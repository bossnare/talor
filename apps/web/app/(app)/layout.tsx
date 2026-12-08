import { Suspense, type ReactNode } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { RequireAuth } from '@/features/auth/require-auth'

/** Private area with sidebar / tab bar. */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <AppShell>
        <Suspense>{children}</Suspense>
      </AppShell>
    </RequireAuth>
  )
}
