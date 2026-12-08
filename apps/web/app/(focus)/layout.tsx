import { Suspense, type ReactNode } from 'react'
import { RequireAuth } from '@/features/auth/require-auth'

/** Private, distraction-free pages (no sidebar): the note editor. */
export default function FocusLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <div className="min-h-dvh bg-notebook">
        <Suspense>{children}</Suspense>
      </div>
    </RequireAuth>
  )
}
