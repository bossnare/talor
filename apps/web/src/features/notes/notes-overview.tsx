'use client'

import { Pin, PinOff, Plus, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { toast } from 'sonner'
import { TalorIcon } from '@/components/brand/logo'
import { Button, buttonVariants } from '@/components/ui/button'
import { useQueryToggle } from '@/hooks/use-query-toggle'
import { useAllNotes, useHomeNotes, useSetPinned, useTrashNotes } from './hooks'
import { NoteCard } from './note-card'
import type { Note } from './types'

/**
 * Notes home. URL state:
 *   ?all=1            show every note instead of pinned + recent
 *   ?sort=&order=     sorting (only with ?all=1)
 *   ?limit=           how many recent notes
 */
export function NotesOverview() {
  const all = useQueryToggle({ key: 'all' })

  return (
    <div className="grid gap-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Your notebook</span>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Notes</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={all.toggle}>
            {all.isOpen ? 'Show less' : 'Show all'}
          </Button>
          <Link href="/note/new" className={buttonVariants({ className: 'hidden md:inline-flex' })}>
            <Plus className="size-4" /> New note
          </Link>
        </div>
      </div>
      {all.isOpen ? <AllNotes /> : <PinnedAndRecent />}
    </div>
  )
}

function PinnedAndRecent() {
  const { data, isPending, isError, refetch } = useHomeNotes()
  if (isPending) return <Skeleton />
  if (isError) return <ErrorState retry={refetch} />
  if (!data.pinned.length && !data.recent.length) return <EmptyState />

  return (
    <>
      {data.pinned.length > 0 && <Group title="Pinned" notes={data.pinned} />}
      {data.recent.length > 0 && <Group title="Recent" notes={data.recent} />}
    </>
  )
}

function AllNotes() {
  const { data, isPending, isError, refetch } = useAllNotes()
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const sort = params.get('sort') ?? 'updatedAt'

  const setSort = (value: string) => {
    const next = new URLSearchParams(params.toString())
    next.set('sort', value)
    router.replace(`${pathname}?${next}`, { scroll: false })
  }

  if (isPending) return <Skeleton />
  if (isError) return <ErrorState retry={refetch} />
  if (!data.length) return <EmptyState />

  return (
    <>
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        Sort by
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="min-h-10 rounded-edge border border-input bg-card px-2 text-foreground"
        >
          <option value="updatedAt">Last edited</option>
          <option value="createdAt">Created</option>
          <option value="title">Title</option>
        </select>
      </label>
      <Grid notes={data} />
    </>
  )
}

function Group({ title, notes }: { title: string; notes: Note[] }) {
  return (
    <section className="grid gap-3">
      <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">{title}</h2>
      <Grid notes={notes} />
    </section>
  )
}

function Grid({ notes }: { notes: Note[] }) {
  const setPinned = useSetPinned()
  const trash = useTrashNotes()

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          href={`/note/${note.id}`}
          actions={
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPinned.mutate({ ids: [note.id], pinned: !note.pinned })}
              >
                {note.pinned ? <PinOff className="size-4" /> : <Pin className="size-4" />}
                {note.pinned ? 'Unpin' : 'Pin'}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => trash.mutate([note.id], { onSuccess: () => toast('Moved to trash') })}
              >
                <Trash2 className="size-4" /> Trash
              </Button>
            </>
          }
        />
      ))}
    </div>
  )
}

const Skeleton = () => (
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="h-36 animate-pulse rounded-panel bg-muted" />
    ))}
  </div>
)

const EmptyState = () => (
  <div className="flex flex-col items-center gap-4 rounded-panel border border-dashed border-border bg-card/60 py-16 text-center">
    <span className="grid size-12 place-items-center rounded-edge bg-primary text-primary-foreground">
      <TalorIcon className="h-6 w-7" />
    </span>
    <p className="text-lg font-medium">Your notebook is empty.</p>
    <p className="max-w-xs text-sm text-muted-foreground">Capture your first idea, it only takes a few seconds.</p>
    <Link href="/note/new" className={buttonVariants()}>
      <Plus className="size-4" /> New note
    </Link>
  </div>
)

const ErrorState = ({ retry }: { retry: () => void }) => (
  <div className="flex flex-col items-center gap-4 rounded-panel border border-border py-16 text-center">
    <p className="font-medium">We couldn&apos;t load your notes.</p>
    <Button variant="secondary" onClick={retry}>
      Try again
    </Button>
  </div>
)
