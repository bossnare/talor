'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useQueryToggle } from '@/hooks/use-query-toggle'
import { safeNext } from '@/lib/utils'
import { supabase } from '@/lib/supabase'
import { useAuth } from './auth-provider'

/**
 * Login overlay driven by the URL: open it with `/?login=1`.
 * `?next=/note/new` sends the user there after sign in.
 */
export function LoginDialog() {
  const { isOpen, close } = useQueryToggle({ key: 'login' })
  const { session } = useAuth()
  const router = useRouter()
  const params = useSearchParams()
  const next = safeNext(params.get('next'))

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  // Already signed in: skip the overlay.
  useEffect(() => {
    if (isOpen && session) router.replace(next)
  }, [isOpen, session, next, router])

  const redirectTo = () =>
    `${process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin}${next}`

  const oauth = (provider: 'google' | 'github') =>
    supabase.auth.signInWithOAuth({ provider, options: { redirectTo: redirectTo() } })

  const magicLink = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo() },
    })
    setLoading(false)
    if (error) toast.error(error.message)
    else toast.success('Check your inbox for the sign-in link')
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent>
        <DialogTitle className="text-2xl font-semibold tracking-tight">Welcome to Talor</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted-foreground">
          Sign in to write, organize and share your stories.
        </DialogDescription>

        <div className="mt-6 grid gap-2.5">
          <Button variant="secondary" size="lg" onClick={() => oauth('google')}>
            Continue with Google
          </Button>
          <Button variant="secondary" size="lg" onClick={() => oauth('github')}>
            Continue with GitHub
          </Button>
        </div>

        <div className="my-5 flex items-center gap-3 font-mono text-xs uppercase text-muted-foreground">
          <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={magicLink} className="grid gap-2.5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-h-12 rounded-edge border border-input bg-background px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button size="lg" disabled={loading}>
            {loading ? 'Sending…' : 'Email me a link'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
