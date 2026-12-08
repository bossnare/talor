'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'next/navigation'
import * as api from './api'
import type { NoteCreate, NoteUpdate } from './types'

/** Pinned + recent notes (the overview). */
export function useHomeNotes() {
  const limit = useSearchParams().get('limit') ?? '8'
  return useQuery({
    queryKey: ['notes', 'home', limit],
    queryFn: () => api.getHomeNotes(new URLSearchParams({ limit })),
  })
}

/** Every note, sorted by ?sort=updatedAt|createdAt|title and ?order=asc|desc. */
export function useAllNotes() {
  const params = useSearchParams()
  const sort = params.get('sort') ?? 'updatedAt'
  const order = params.get('order') ?? 'desc'
  return useQuery({
    queryKey: ['notes', 'all', sort, order],
    queryFn: () => api.getNotes(new URLSearchParams({ sort, order })),
  })
}

export const useTrash = () => useQuery({ queryKey: ['notes', 'trash'], queryFn: api.getTrash })

export const useNote = (id: string) =>
  useQuery({ queryKey: ['notes', 'one', id], queryFn: () => api.getNote(id) })

/** Builds a mutation that refreshes every notes list on success. */
function useNotesMutation<TVars, TResult>(fn: (vars: TVars) => Promise<TResult>) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notes'] }),
  })
}

export const useCreateNote = () => useNotesMutation((data: NoteCreate) => api.createNote(data))

export const useUpdateNote = () =>
  useMutation({ mutationFn: ({ id, data }: { id: string; data: NoteUpdate }) => api.updateNote(id, data) })

export const useSetPinned = () =>
  useNotesMutation(({ ids, pinned }: { ids: string[]; pinned: boolean }) => api.setPinned(ids, pinned))

export const useTrashNotes = () => useNotesMutation((ids: string[]) => api.trashNotes(ids))
export const useRestoreNotes = () => useNotesMutation((ids: string[]) => api.restoreNotes(ids))
export const useDeleteNotes = () => useNotesMutation((ids: string[]) => api.deleteNotes(ids))
