import { useEffect, useState } from 'react'

export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

/**
 * Runs `fn` whenever `key` changes and returns its state. Pass `key = null` to skip.
 * Results are tagged with the key they belong to, so a slow, stale response is never shown.
 */
export function useAsync<T>(fn: () => Promise<T>, key: string | null): AsyncState<T> {
  const [result, setResult] = useState<{ key: string; state: AsyncState<T> } | null>(null)

  useEffect(() => {
    if (!key) return
    let alive = true
    fn().then(
      (data) => alive && setResult({ key, state: { status: 'success', data } }),
      (error: unknown) => alive && setResult({ key, state: { status: 'error', error: error instanceof Error ? error : new Error(String(error)) } }),
    )
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  if (!key) return { status: 'idle' }
  return result?.key === key ? result.state : { status: 'loading' }
}
