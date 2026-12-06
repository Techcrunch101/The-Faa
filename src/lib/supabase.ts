import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** True when the public Supabase URL and anon key are set. The service-role key is never used in the browser. */
export const isConfigured = Boolean(url && anon)

export const supabase = createClient(url || 'http://localhost:54321', anon || 'public-anon-key-not-set', {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
})
