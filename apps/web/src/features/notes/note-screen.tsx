'use client'

import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { NoteEditor } from './note-editor'
import { useNote } from './hooks'

/** Loads one note, then shows it as preview or editor. */
export function NoteScreen({ id, mode }: { id: string; mode: 'edit' | 'preview' }) {
  const { data: note, isPending, isError } = useNote(id)

  if (isPending) return <div className="mx-auto mt-24 h-40 max-w-3xl animate-pulse rounded-panel bg-muted" />

  if (isError || !note) {
    return (
      <div className="mx-auto mt-24 flex max-w-sm flex-col items-center gap-4 text-center">
        <h1 className="text-xl font-semibold">We couldn&apos;t find this note.</h1>
        <Link href="/app" className={buttonVariants()}>
          Back to notes
        </Link>
      </div>
    )
  }

  return <NoteEditor key={note.id} mode={mode} note={note} />
}
