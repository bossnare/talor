'use client'

import { FileText, LogOut, Plus, Trash2, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { Logo } from '@/components/brand/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button, buttonVariants } from '@/components/ui/button'
import { useAuth } from '@/features/auth/auth-provider'
import { cn } from '@/lib/utils'

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/app', label: 'Notes', icon: FileText },
  { href: '/app/trash', label: 'Trash', icon: Trash2 },
]

/**
 * Desktop: sidebar on the left.
 * Mobile: slim top bar + bottom tab bar (safe-area aware).
 */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { signOut } = useAuth()

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[240px_1fr]">
      {/* desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 bg-sidebar p-4 text-sidebar-foreground md:flex">
        <Logo href="/app" className="px-2 pt-1 [&>span]:bg-sidebar-foreground [&>span]:text-sidebar" />
        <Link href="/note/new" className={buttonVariants({ className: 'w-full bg-sidebar-foreground text-sidebar hover:opacity-90' })}>
          <Plus className="size-4" /> New note
        </Link>
        <nav className="grid gap-1">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-edge px-3 py-2.5 text-[15px] text-sidebar-foreground/70 transition-colors hover:bg-sidebar-foreground/10',
                pathname === href && 'bg-sidebar-foreground/15 text-sidebar-foreground',
              )}
            >
              <Icon className="size-4.5" /> {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex items-center justify-between">
          <ThemeToggle className="text-sidebar-foreground hover:bg-sidebar-foreground/10" />
          <Button variant="ghost" size="sm" onClick={signOut} className="text-sidebar-foreground hover:bg-sidebar-foreground/10">
            <LogOut className="size-4" /> Sign out
          </Button>
        </div>
      </aside>

      <div className="min-w-0 bg-notebook">
        {/* mobile top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-background/90 px-4 pb-2 pt-[calc(0.5rem+env(safe-area-inset-top))] backdrop-blur md:hidden">
          <Logo href="/app" />
          <div className="flex items-center">
            <ThemeToggle />
            <Button variant="ghost" size="icon" aria-label="Sign out" onClick={signOut}>
              <LogOut className="size-4.5" />
            </Button>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-5 py-6 pb-28 sm:px-8 md:pb-10">{children}</main>

        {/* mobile tab bar */}
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 items-center border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
          <TabLink href="/app" label="Notes" icon={FileText} active={pathname === '/app'} />
          <Link
            href="/note/new"
            aria-label="New note"
            className="mx-auto my-2 grid size-12 place-items-center rounded-edge bg-primary text-primary-foreground"
          >
            <Plus className="size-5" />
          </Link>
          <TabLink href="/app/trash" label="Trash" icon={Trash2} active={pathname === '/app/trash'} />
        </nav>
      </div>
    </div>
  )
}

function TabLink({ href, label, icon: Icon, active }: { href: string; label: string; icon: LucideIcon; active: boolean }) {
  return (
    <Link
      href={href}
      className={cn('flex flex-col items-center gap-1 py-2.5 text-xs text-muted-foreground', active && 'text-foreground')}
    >
      <Icon className="size-5" />
      {label}
    </Link>
  )
}
