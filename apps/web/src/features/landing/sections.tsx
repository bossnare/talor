import Link from 'next/link'
import type { ReactNode } from 'react'
import { Logo } from '@/components/brand/logo'
import { buttonVariants } from '@/components/ui/button'

/* Sections below the hero: Features, HowItWorks, FinalCta, Footer. */

function SectionHead({ eyebrow, title }: { eyebrow: string; title: ReactNode }) {
  return (
    <div className="max-w-xl">
      <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}

const FEATURES = [
  {
    n: '01',
    title: 'From notes to stories',
    text: 'Pick the notes that belong together and stitch them into a draft. Each passage keeps a link back to where it started.',
    soon: true,
    visual: (
      <div className="flex items-center gap-2 font-mono text-[11px]">
        <span className="rounded-edge border border-border bg-card px-2 py-1">note</span>
        <span className="rounded-edge border border-border bg-card px-2 py-1">note</span>
        <span className="text-muted-foreground">→</span>
        <span className="rounded-edge bg-primary px-2 py-1 text-primary-foreground">story</span>
      </div>
    ),
  },
  {
    n: '02',
    title: 'A kanban for writing',
    text: 'Move work through idea, outline, draft, review and published. Every card is a note or a chapter, so you always see what is next.',
    soon: true,
    visual: (
      <div className="grid w-full max-w-[220px] grid-cols-3 gap-1.5">
        {[2, 1, 1].map((cards, i) => (
          <div key={i} className="grid content-start gap-1.5 rounded-edge border border-border bg-background p-1.5">
            {Array.from({ length: cards }).map((_, j) => (
              <span key={j} className="h-4 rounded-edge border border-primary/30 bg-primary/20" />
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    n: '03',
    title: 'Write together',
    text: 'Invite your team, suggest edits, comment on a paragraph. Share a read-only link with anyone, no account needed.',
    soon: true,
    visual: (
      <div className="grid gap-1.5 text-[11px]">
        <span className="w-4/5 rounded-edge border border-border bg-background px-2 py-1">Maybe start with the smell?</span>
        <span className="ml-auto w-3/5 rounded-edge bg-primary px-2 py-1 text-primary-foreground">
          Good call.
        </span>
      </div>
    ),
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1200px] scroll-mt-8 px-5 py-20 sm:px-8">
      <SectionHead eyebrow="Features" title="Everything between a loose note and a finished story." />
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
        <span className="font-medium text-foreground">Today:</span> fast notes, a clean editor with autosave,
        pinning and a trash. <span className="font-medium text-foreground">Next:</span> the three below.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {FEATURES.map((f) => (
          <article key={f.n} className="flex flex-col gap-5 rounded-panel border border-border bg-card p-6">
            <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>{f.n}</span>
              {f.soon && (
                <span className="rounded-edge border border-border px-2 py-0.5 uppercase">Soon</span>
              )}
            </div>
            <div className="grid h-24 place-items-center rounded-edge bg-surface p-3">{f.visual}</div>
            <h3 className="text-xl font-semibold tracking-tight">{f.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}


const USE_CASES = [
  {
    who: 'Small teams',
    title: 'One place for drafts and feedback.',
    text: 'Stop chasing ideas across five chats. Keep notes, drafts and comments together, and see what stage everything is in.',
  },
  {
    who: 'Students',
    title: 'From lecture notes to a finished essay.',
    text: 'Gather your notes and sources, stitch them into a first draft, then refine it with a classmate or a teacher.',
  },
  {
    who: 'Writers',
    title: 'Scenes and fragments become chapters.',
    text: 'Collect every spark as it comes, then assemble the pieces into a story you can share when it is ready.',
  },
]

export function UseCases() {
  return (
    <section id="use-cases" className="mx-auto max-w-[1200px] scroll-mt-8 px-5 pb-20 sm:px-8">
      <SectionHead eyebrow="Use cases" title="Built for people who write to think." />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {USE_CASES.map((u) => (
          <article key={u.who} className="flex flex-col gap-3 rounded-panel border border-border bg-surface p-6">
            <span className="w-fit rounded-edge bg-primary px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-primary-foreground">
              {u.who}
            </span>
            <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight">{u.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{u.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

const STEPS = [
  { title: 'Capture', text: 'Jot an idea in seconds, from your phone or your desk.' },
  { title: 'Stitch', text: 'Bring the right notes together and shape the draft.' },
  { title: 'Share', text: 'Send a clean reading link to your team or your readers.' },
]

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-[1200px] scroll-mt-8 px-5 pb-20 sm:px-8">
      <SectionHead eyebrow="How it works" title="Three calm steps." />
      <ol className="mt-10 grid divide-y divide-border rounded-panel border border-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {STEPS.map((s, i) => (
          <li key={s.title} className="p-6">
            <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8">
      <div className="relative overflow-hidden rounded-panel border border-border px-6 py-14 text-center sm:py-20">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(60%_80%_at_20%_0%,oklch(0.88_0.09_158/0.7),transparent_70%),radial-gradient(50%_70%_at_90%_100%,oklch(0.92_0.08_85/0.6),transparent_70%)] dark:bg-[radial-gradient(60%_80%_at_20%_0%,oklch(0.4_0.07_160/0.5),transparent_70%),radial-gradient(50%_70%_at_90%_100%,oklch(0.45_0.07_80/0.25),transparent_70%)]"
        />
        <div className="relative mx-auto flex max-w-lg flex-col items-center gap-6">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
            Your notes already have a story in them.
          </h2>
          <Link href="/?login=1" className={buttonVariants({ size: 'lg' })}>
            Start a notebook
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <Logo />
        <span>© {new Date().getFullYear()} Talor</span>
      </div>
    </footer>
  )
}
