import { formatDistanceToNow } from 'date-fns'
import { Pin } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { Note } from './types'

type Props = {
  note: Note
  /** Where the card links to. Omit for a non-clickable card (trash). */
  href?: string
  /** Date shown in the footer. */
  date?: 'updatedAt' | 'deletedAt'
  actions?: ReactNode
}

export function NoteCard({ note, href, date = 'updatedAt', actions }: Props) {
  const body = (
    <>
      <h3 className="line-clamp-1 font-semibold">{note.title || 'Untitled'}</h3>
      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{note.content}</p>
      <div className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase text-muted-foreground">
        {note.pinned && <Pin className="size-3 rotate-45 text-primary" />}
        {formatDistanceToNow(new Date(note[date]), { addSuffix: true })}
      </div>
    </>
  )

  return (
    <article className="flex flex-col rounded-panel border border-border bg-card transition-colors hover:border-primary/40">
      {href ? (
        <Link href={href} className="flex-1 p-4">
          {body}
        </Link>
      ) : (
        <div className="flex-1 p-4">{body}</div>
      )}
      {actions && (
        <div className={cn('flex items-center gap-1 border-t border-border p-1.5')}>{actions}</div>
      )}
    </article>
  )
}
