import { NoteScreen } from '@/features/notes/note-screen'

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <NoteScreen id={id} mode="preview" />
}
