'use client'

import { CharacterCount, Placeholder } from '@tiptap/extensions'
import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Bold, ChevronLeft, Heading2, Italic, List, ListOrdered, Redo2, Undo2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useQueryToggle } from '@/hooks/use-query-toggle'
import { cn } from '@/lib/utils'
import { useCreateNote, useUpdateNote } from './hooks'
import type { Note } from './types'

type Props = { mode: 'new' | 'edit' | 'preview'; note?: Note }

const CHAR_LIMIT = 5000
const AUTOSAVE_DELAY = 800

export function NoteEditor({ mode, note }: Props) {
  const router = useRouter()
  const [title, setTitle] = useState(note?.title ?? '')
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  // `?ui=discard` opens the "discard changes?" dialog, so Back closes it on mobile.
  const discard = useQueryToggle({ key: 'ui', value: 'discard' })

  const createNote = useCreateNote()
  const updateNote = useUpdateNote()

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'Start writing…' }),
      CharacterCount.configure({ limit: CHAR_LIMIT }),
    ],
    content: note?.jsonContent,
    editable: mode !== 'preview',
    immediatelyRender: false,
    editorProps: { attributes: { class: 'min-h-[55dvh] outline-none' } },
  })

  const doc = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor
        ? {
            json: editor.getJSON(),
            text: editor.getText(),
            chars: editor.storage.characterCount.characters() as number,
          }
        : null,
  })

  const hasContent = Boolean(title.trim() || doc?.text.trim())
  const snapshot = doc ? JSON.stringify({ title, json: doc.json }) : null

  // Autosave in edit mode: the first snapshot is the baseline, later changes are saved.
  const baseline = useRef<string | null>(null)
  useEffect(() => {
    if (mode !== 'edit' || !note || !doc || !snapshot) return
    if (baseline.current === null) {
      baseline.current = snapshot
      return
    }
    if (snapshot === baseline.current) return

    setStatus('saving')
    const timer = setTimeout(async () => {
      try {
        await updateNote.mutateAsync({
          id: note.id,
          data: { title, content: doc.text, jsonContent: doc.json },
        })
        baseline.current = snapshot
        setStatus('saved')
      } catch {
        setStatus('error')
        toast.error('Could not save your changes')
      }
    }, AUTOSAVE_DELAY)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snapshot])

  const create = async () => {
    if (!doc) return
    try {
      await createNote.mutateAsync({ title, content: doc.text, jsonContent: doc.json })
      toast.success('Note created')
      router.replace('/app')
    } catch {
      toast.error('Could not create the note')
    }
  }

  const goBack = () => {
    if (mode === 'new' && hasContent) discard.open()
    else router.push('/app')
  }

  const statusLabel = { idle: '', saving: 'Saving…', saved: 'Saved', error: 'Not saved' }[status]

  return (
    <div className="mx-auto max-w-3xl px-5 pb-32 sm:px-8">
      <header className="sticky top-0 z-10 -mx-5 flex items-center gap-2 border-b border-border bg-background/90 px-3 py-2 backdrop-blur sm:-mx-8 sm:px-6">
        <Button variant="ghost" size="icon" onClick={goBack} aria-label="Back">
          <ChevronLeft className="size-5" />
        </Button>
        <span className="flex-1 font-mono text-xs uppercase text-muted-foreground">
          {mode === 'preview' ? 'Reading' : statusLabel || (mode === 'new' ? 'New note' : 'Editing')}
        </span>
        {mode === 'new' && (
          <Button onClick={create} disabled={!hasContent || createNote.isPending}>
            {createNote.isPending ? 'Creating…' : 'Create'}
          </Button>
        )}
        {mode === 'preview' && note && (
          <Link href={`/note/${note.id}/edit`} className="inline-flex min-h-11 items-center rounded-edge bg-primary px-4.5 text-[15px] font-medium text-primary-foreground hover:bg-primary-hover">
            Edit
          </Link>
        )}
      </header>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        readOnly={mode === 'preview'}
        placeholder="Title"
        className="mt-8 w-full bg-transparent text-3xl font-semibold tracking-tight outline-none placeholder:text-muted-foreground/60 sm:text-4xl"
      />

      <EditorContent
        editor={editor}
        className="prose mt-4 max-w-none text-foreground prose-headings:text-foreground prose-strong:text-foreground prose-p:text-foreground prose-li:text-foreground prose-p:leading-8 [&_.tiptap_p.is-editor-empty:first-child::before]:pointer-events-none [&_.tiptap_p.is-editor-empty:first-child::before]:float-left [&_.tiptap_p.is-editor-empty:first-child::before]:h-0 [&_.tiptap_p.is-editor-empty:first-child::before]:text-muted-foreground/60 [&_.tiptap_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]"
      />

      {mode !== 'preview' && editor && (
        <EditorToolbar editor={editor} chars={doc?.chars ?? 0} />
      )}

      <Dialog open={discard.isOpen} onOpenChange={(o) => !o && discard.close()}>
        <DialogContent>
          <DialogTitle className="text-xl font-semibold">Discard this note?</DialogTitle>
          <DialogDescription className="mt-1 text-sm text-muted-foreground">
            You have unsaved writing. It will be lost.
          </DialogDescription>
          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            <Button variant="secondary" onClick={discard.close}>
              Keep writing
            </Button>
            <Button variant="destructive" onClick={() => router.push('/app')}>
              Discard
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/** Fixed to the bottom on every screen: thumb-friendly on mobile. */
function EditorToolbar({ editor, chars }: { editor: Editor; chars: number }) {
  const s = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor.isActive('bold'),
      italic: editor.isActive('italic'),
      h2: editor.isActive('heading', { level: 2 }),
      bullet: editor.isActive('bulletList'),
      ordered: editor.isActive('orderedList'),
      canUndo: editor.can().undo(),
      canRedo: editor.can().redo(),
    }),
  })
  const run = () => editor.chain().focus()

  const items = [
    { label: 'Bold', icon: Bold, active: s.bold, on: () => run().toggleBold().run() },
    { label: 'Italic', icon: Italic, active: s.italic, on: () => run().toggleItalic().run() },
    { label: 'Heading', icon: Heading2, active: s.h2, on: () => run().toggleHeading({ level: 2 }).run() },
    { label: 'Bullet list', icon: List, active: s.bullet, on: () => run().toggleBulletList().run() },
    { label: 'Numbered list', icon: ListOrdered, active: s.ordered, on: () => run().toggleOrderedList().run() },
    { label: 'Undo', icon: Undo2, disabled: !s.canUndo, on: () => run().undo().run() },
    { label: 'Redo', icon: Redo2, disabled: !s.canRedo, on: () => run().redo().run() },
  ]

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center gap-1 overflow-x-auto px-3 py-1.5">
        {items.map(({ label, icon: Icon, active, disabled, on }) => (
          <Button
            key={label}
            variant="ghost"
            size="icon"
            aria-label={label}
            disabled={disabled}
            onClick={on}
            className={cn(active && 'bg-accent text-accent-foreground')}
          >
            <Icon className="size-4.5" />
          </Button>
        ))}
        <span className="ml-auto shrink-0 pl-3 font-mono text-[11px] text-muted-foreground">
          {chars}/{CHAR_LIMIT}
        </span>
      </div>
    </div>
  )
}
