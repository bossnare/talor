import type { JSONContent } from '@tiptap/react'

export interface Note {
  id: string
  title: string
  content: string
  jsonContent: JSONContent
  pinned: boolean
  color: string
  status: string
  userId: string
  deletedAt: string
  createdAt: string
  updatedAt: string
}

export type NoteCreate = Pick<Note, 'title' | 'content' | 'jsonContent'> & { color?: string }
export type NoteUpdate = Partial<Omit<Note, 'id' | 'userId'>>

export type HomeNotes = {
  pinned: Note[]
  recent: Note[]
  meta: { total: number; recent: number; pinned: number }
}
