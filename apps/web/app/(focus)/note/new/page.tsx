import { NoteEditor } from '@/features/notes/note-editor'

export const metadata = { title: 'New note' }

export default function NewNotePage() {
  return <NoteEditor mode="new" />
}
