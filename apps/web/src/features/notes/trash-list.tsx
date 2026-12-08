'use client'

import { RotateCcw, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useDeleteNotes, useRestoreNotes, useTrash } from './hooks'
import { NoteCard } from './note-card'

export function TrashList() {
  const { data, isPending, isError } = useTrash()
  const restore = useRestoreNotes()
  const remove = useDeleteNotes()

  return (
    <div className="grid gap-6">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">Kept for 30 days</span>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Trash</h1>
        <p className="mt-1 text-sm text-muted-foreground">Restore a note, or delete it for good.</p>
      </div>

      {isPending && <div className="h-36 animate-pulse rounded-panel bg-muted" />}
      {isError && <p className="text-sm text-muted-foreground">We couldn&apos;t load the trash.</p>}
      {data && data.data.length === 0 && (
        <p className="rounded-panel border border-dashed border-border py-16 text-center text-muted-foreground">
          Trash is empty.
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data?.data.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            date="deletedAt"
            actions={
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => restore.mutate([note.id], { onSuccess: () => toast('Note restored') })}
                >
                  <RotateCcw className="size-4" /> Restore
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => remove.mutate([note.id], { onSuccess: () => toast('Note deleted') })}
                >
                  <Trash2 className="size-4" /> Delete
                </Button>
              </>
            }
          />
        ))}
      </div>
    </div>
  )
}
