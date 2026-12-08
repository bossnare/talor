'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { TalorIcon } from '@/components/brand/logo'
import { useAuth } from './auth-provider'

/** Wrap private pages. Signed-out users are sent to `/?login=1&next=<current page>`. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, pending } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!pending && !session) router.replace(`/?login=1&next=${encodeURIComponent(pathname)}`)
  }, [pending, session, pathname, router])

  if (pending || !session) {
    return (
      <div className="grid min-h-dvh place-items-center bg-background text-primary">
        <TalorIcon className="h-8 w-9 animate-pulse" />
      </div>
    )
  }
  return <>{children}</>
}
