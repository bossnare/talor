import { api } from '@/lib/api'
import type { HomeNotes, Note, NoteCreate, NoteUpdate } from './types'

type Wrapped<T> = { data: T; message?: string }
type Message = { message: string }

export const getNotes = async (params: URLSearchParams) =>
  (await api.get<Wrapped<Note[]>>(`/notes?${params}`)).data

export const getHomeNotes = async (params: URLSearchParams) =>
  (await api.get<Wrapped<HomeNotes>>(`/notes/home?${params}`)).data

export const getTrash = () => api.get<{ count: number; data: Note[] }>('/notes/trash')

export const getNote = async (id: string) => (await api.get<Wrapped<Note>>(`/notes/${id}`)).data

export const createNote = (data: NoteCreate) => api.post<Wrapped<Note>>('/notes', data)

export const updateNote = (id: string, data: NoteUpdate) =>
  api.patch<Message>(`/notes/${id}/update`, data)

export const setPinned = (ids: string[], pinned: boolean) =>
  api.patch<Message>('/notes/bulk/pinned', { ids, data: { pinned } })

export const trashNotes = (ids: string[]) => api.patch<Message>('/notes', { idsToRemove: ids })

export const restoreNotes = (ids: string[]) =>
  api.patch<Message>('/notes/restore', { idsToRestore: ids })

export const deleteNotes = (ids: string[]) =>
  api.delete<Message>('/notes', { idsToRemove: ids })
