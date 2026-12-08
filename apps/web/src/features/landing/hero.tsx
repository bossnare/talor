import Link from 'next/link'
import type { ReactNode } from 'react'
import { Logo } from '@/components/brand/logo'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/* Hero: approved design (light + dark). Child components live in this file on purpose. */

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'How it works', href: '#how' },
] as const

function Navbar() {
  return (
    <header className="flex items-center justify-between gap-4 py-7">
      <Logo />
      <nav className="hidden gap-8 text-[15px] text-muted-foreground md:flex">
        {NAV_LINKS.map(({ label, href }) => (
          <a key={label} href={href} className="transition-opacity hover:opacity-70">
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <Link href="/?login=1" className="px-2 py-2.5 text-[15px]">
          Sign in
        </Link>
        <Link href="/?login=1" className={buttonVariants({ size: 'md' })}>
          Start writing
        </Link>
      </div>
    </header>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-edge border border-primary/25 bg-card/70 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
      {children}
    </span>
  )
}

/** Gradient (primary-tinted + two off-theme hues) and subtle notebook grid. */
function HeroBackground() {
  return (
    <>
      <div
        aria-hidden
        className={cn(
          'absolute inset-0',
          // light
          'bg-[radial-gradient(60%_55%_at_15%_0%,oklch(0.88_0.09_158/0.8),transparent_70%),radial-gradient(45%_45%_at_92%_8%,oklch(0.92_0.08_85/0.75),transparent_70%),radial-gradient(50%_40%_at_72%_62%,oklch(0.9_0.05_235/0.55),transparent_70%)]',
          // dark
          'dark:bg-[radial-gradient(60%_55%_at_15%_0%,oklch(0.4_0.07_160/0.55),transparent_70%),radial-gradient(45%_45%_at_92%_8%,oklch(0.45_0.07_80/0.3),transparent_70%),radial-gradient(50%_40%_at_72%_62%,oklch(0.4_0.06_235/0.3),transparent_70%)]',
        )}
      />
      <div
        aria-hidden
        className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_50%,transparent_100%)]"
        style={{
          backgroundSize: '32px 32px',
          backgroundImage:
            'linear-gradient(to right, color-mix(in oklch, var(--primary) 8%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--primary) 8%, transparent) 1px, transparent 1px)',
        }}
      />
    </>
  )
}

function SidebarItem({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <div className={cn('rounded-edge px-2.5 py-2', active && 'bg-[oklch(0.85_0.068_158/0.16)]')}>
      {children}
    </div>
  )
}

type NoteCardProps = {
  title: string
  excerpt: string
  meta: string
  active?: boolean
}

function NoteCard({ title, excerpt, meta, active }: NoteCardProps) {
  return (
    <div
      className={cn(
        'rounded-edge border p-3',
        active ? 'border-primary/40 bg-card' : 'border-border',
      )}
    >
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-1 text-[13px] text-muted-foreground">{excerpt}</div>
      <div className="mt-2 font-mono text-[11px] uppercase text-muted-foreground">{meta}</div>
    </div>
  )
}

function AppPreview() {
  return (
    <section
      aria-label="App preview"
      className="mt-18 grid h-[430px] overflow-hidden rounded-panel border border-primary/20 bg-card shadow-[0_40px_70px_-30px_oklch(0.268_0.032_165/0.45)] dark:shadow-[0_40px_70px_-30px_oklch(0_0_0/0.6)] md:grid-cols-[210px_270px_1fr]"
    >
      <aside className="hidden flex-col gap-1 bg-[oklch(0.268_0.032_165)] p-5 text-sm text-[oklch(0.85_0.068_158)] dark:bg-sidebar md:flex">
        <div className="px-2.5 pb-2.5 font-mono text-[11px] uppercase tracking-[0.08em] opacity-60">
          Notebooks
        </div>
        <SidebarItem active>All notes</SidebarItem>
        <SidebarItem>Stories</SidebarItem>
        <SidebarItem>Ideas</SidebarItem>
        <SidebarItem>Journal</SidebarItem>
      </aside>

      <div className="hidden flex-col gap-2.5 border-r border-border bg-surface p-3.5 md:flex">
        <NoteCard
          active
          title="The market at dawn"
          excerpt="Steam rises from the first pots before…"
          meta="Story · Today"
        />
        <NoteCard
          title="Ideas for the weekend"
          excerpt="Call Mum, fix the shelf, finish chapter two…"
          meta="Note · Yesterday"
        />
      </div>

      <article
        className="overflow-hidden px-10 py-8"
        style={{
          backgroundSize: '100% 32px',
          backgroundImage:
            'linear-gradient(to bottom, transparent 31px, color-mix(in oklch, var(--primary) 6%, transparent) 32px)',
        }}
      >
        <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
          Story · Draft
        </div>
        <h2 className="mb-4 mt-2 text-3xl font-semibold leading-[1.1] tracking-tight">
          The market at dawn
        </h2>
        <p className="max-w-[520px] text-base leading-8">
          Steam rises from the first pots before anyone has said a word. The sellers set out
          their baskets one by one, and the street slowly turns from grey to gold.
          <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 bg-primary" />
        </p>
      </article>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background font-sans text-foreground">
      <HeroBackground />

      <div className="relative mx-auto max-w-[1200px] px-5 pb-20 sm:px-8">
        <Navbar />

        <section className="mx-auto mt-12 flex max-w-[780px] flex-col items-center gap-7 text-center sm:mt-18">
          <Eyebrow>Notes · Stories · One notebook</Eyebrow>

          <h1 className="text-[clamp(42px,6.4vw,76px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Write the day down.
            <br />
            Keep the{' '}
            <span className="rounded-edge bg-[oklch(0.85_0.068_158)] px-2.5 text-[oklch(0.268_0.032_165)]">
              story.
            </span>
          </h1>

          <p className="max-w-[560px] text-[19px] leading-relaxed text-muted-foreground">
            A quiet notebook for quick notes and long stories. Capture an idea in seconds, then
            grow it into something you want to share.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/?login=1" className={buttonVariants({ size: 'lg' })}>
              Start a notebook
            </Link>
            <Link href="#features" className={buttonVariants({ size: 'lg', variant: 'secondary' })}>
              See what's inside
            </Link>
          </div>

          <span className="font-mono text-xs text-muted-foreground">
            Made for small teams, students and writers
          </span>
        </section>

        <AppPreview />
      </div>
    </div>
  )
}
