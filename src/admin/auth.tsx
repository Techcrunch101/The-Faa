import { createContext, useContext } from 'react'
import type { AdminRole } from '../lib/types'

export interface AdminCtx {
  email: string
  role: AdminRole
  signOut: () => Promise<void>
}

export const AdminContext = createContext<AdminCtx | null>(null)

export function useAdmin(): AdminCtx {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used inside the admin area')
  return ctx
}

const allow = (...roles: AdminRole[]) => (r: AdminRole) => roles.includes(r)

/**
 * What each role may do in the interface. The database enforces the same rules with Row Level Security,
 * so hiding a button here is a convenience, never the only protection.
 */
export const can = {
  registrations: allow('super_admin', 'admin', 'reviewer'),
  export: allow('super_admin', 'admin'),
  content: allow('super_admin', 'admin', 'editor'),
  users: allow('super_admin'),
}

export const ROLE_LABEL: Record<AdminRole, string> = {
  super_admin: 'Super admin',
  admin: 'Admin',
  reviewer: 'Reviewer',
  editor: 'Editor',
}
