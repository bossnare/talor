import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

/** Only allow same-site relative redirects (?next=/app). */
export const safeNext = (value: string | null, fallback = '/app') =>
  value && value.startsWith('/') && !value.startsWith('//') ? value : fallback
