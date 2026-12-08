'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

type Options = { key: string; value?: string }

/**
 * UI state stored in the URL, e.g. `?login=1` opens the login overlay.
 * - open()  pushes a history entry, so the mobile Back button closes the overlay.
 * - close() removes the param without adding history.
 * Other params (like ?next=) are kept.
 */
export function useQueryToggle({ key, value = '1' }: Options) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const isOpen = searchParams.get(key) === value

  const update = useCallback(
    (mode: 'push' | 'replace', next: string | null) => {
      const params = new URLSearchParams(window.location.search)
      if (next === null) params.delete(key)
      else params.set(key, next)
      const query = params.toString()
      router[mode](query ? `${pathname}?${query}` : pathname, { scroll: false })
    },
    [key, pathname, router],
  )

  const open = useCallback(() => !isOpen && update('push', value), [isOpen, update, value])
  const close = useCallback(() => update('replace', null), [update])
  const toggle = useCallback(() => (isOpen ? close() : open()), [isOpen, open, close])

  return { isOpen, open, close, toggle }
}
