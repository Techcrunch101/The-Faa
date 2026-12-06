// Supabase Edge Function: invite-admin
// Lets a signed-in super_admin invite a new administrator by email.
// The service-role key exists ONLY here, as an Edge Function secret. It is never sent to the browser.
//
// Deploy:  supabase functions deploy invite-admin
// Secrets: SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are provided automatically.
//          Optionally set SITE_URL (e.g. https://faa.example.org) for the invite redirect.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

const ROLES = ['super_admin', 'admin', 'reviewer', 'editor']

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  const authHeader = req.headers.get('Authorization')
  if (!authHeader) return json({ error: 'Not signed in' }, 401)

  // 1. Who is calling? Use their own JWT, so RLS and role checks apply to them.
  const caller = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: authHeader } },
  })
  const { data: role, error: roleErr } = await caller.rpc('current_admin_role')
  if (roleErr || role !== 'super_admin') return json({ error: 'Only a super admin can invite administrators' }, 403)

  // 2. Validate input.
  let body: { email?: string; role?: string }
  try { body = await req.json() } catch { return json({ error: 'Invalid JSON' }, 400) }
  const email = (body.email ?? '').trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ error: 'Enter a valid email address' }, 400)
  if (!ROLES.includes(body.role ?? '')) return json({ error: 'Invalid role' }, 400)

  // 3. Privileged work with the service-role client.
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { error: upsertErr } = await admin.from('admin_users').upsert({ email, role: body.role })
  if (upsertErr) return json({ error: upsertErr.message }, 400)

  const siteUrl = Deno.env.get('SITE_URL')
  const { error: inviteErr } = await admin.auth.admin.inviteUserByEmail(email, siteUrl ? { redirectTo: `${siteUrl}/admin` } : undefined)
  // If the person already has an account, the role is still granted; just say so.
  if (inviteErr && !/already|registered/i.test(inviteErr.message)) return json({ error: inviteErr.message }, 400)

  return json({ ok: true, invited: !inviteErr })
})
