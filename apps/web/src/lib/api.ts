import { supabase } from './supabase'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? ''
const TIMEOUT_MS = 8000

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message)
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const {
    data: { session },
  } = await supabase.auth.getSession()

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: {
      ...(body !== undefined && { 'Content-Type': 'application/json' }),
      ...(session && { Authorization: `Bearer ${session.access_token}` }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  const json = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(json?.message ?? res.statusText, res.status)
  return json as T
}

/** Tiny REST client. Every call sends the Supabase access token as Bearer. */
export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
  delete: <T>(path: string, body?: unknown) => request<T>('DELETE', path, body),
}
