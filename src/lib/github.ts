/**
 * Minimal GitHub REST client for a static site.
 *
 * - No token is used or needed. Unauthenticated requests are limited to
 *   60 per hour per visitor IP, so every response is cached in
 *   localStorage for an hour and stale data is reused if the limit is hit.
 * - Never put a personal access token in this file or in any VITE_ variable:
 *   everything in a static build is public.
 */

const API = 'https://api.github.com'
const TTL_MS = 60 * 60 * 1000
const PREFIX = 'gh-cache:v1:'

export interface GitHubRepo {
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
  archived: boolean
  updated_at: string
  pushed_at: string
  homepage: string | null
  topics?: string[]
}

export class GitHubError extends Error {
  kind: 'rate-limit' | 'not-found' | 'network' | 'other'
  resetAt?: Date
  constructor(kind: GitHubError['kind'], message: string, resetAt?: Date) {
    super(message)
    this.kind = kind
    this.resetAt = resetAt
  }
}

interface CacheEntry<T> {
  t: number
  data: T
}

const readCache = <T>(key: string): CacheEntry<T> | null => {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? (JSON.parse(raw) as CacheEntry<T>) : null
  } catch {
    return null
  }
}

const writeCache = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ t: Date.now(), data }))
  } catch {
    /* storage full or unavailable: caching is optional */
  }
}

async function request<T>(path: string, init: RequestInit & { asText?: boolean } = {}): Promise<T> {
  const cached = readCache<T>(path)
  if (cached && Date.now() - cached.t < TTL_MS) return cached.data

  let res: Response
  try {
    res = await fetch(API + path, {
      ...init,
      headers: { Accept: 'application/vnd.github+json', ...(init.headers ?? {}) },
    })
  } catch {
    if (cached) return cached.data
    throw new GitHubError('network', 'GitHub could not be reached. Check your connection and reload the page.')
  }

  if (res.status === 403 || res.status === 429) {
    if (cached) return cached.data
    const reset = Number(res.headers.get('x-ratelimit-reset'))
    const resetAt = reset ? new Date(reset * 1000) : undefined
    throw new GitHubError(
      'rate-limit',
      `GitHub's hourly request limit for your network has been reached${
        resetAt ? `. It resets at ${resetAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''
      }.`,
      resetAt,
    )
  }
  if (res.status === 404) throw new GitHubError('not-found', 'This repository or user was not found on GitHub.')
  if (!res.ok) {
    if (cached) return cached.data
    throw new GitHubError('other', `GitHub returned an error (${res.status}).`)
  }

  const data = (init.asText ? await res.text() : await res.json()) as T
  writeCache(path, data)
  return data
}

export const fetchUserRepos = (username: string) =>
  request<GitHubRepo[]>(`/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`)

export const fetchRepo = (fullName: string) => request<GitHubRepo>(`/repos/${fullName}`)

export const fetchReadme = (fullName: string) =>
  request<string>(`/repos/${fullName}/readme`, { headers: { Accept: 'application/vnd.github.raw+json' }, asText: true })

/** Colors from github/linguist for the languages you're most likely to use. */
export const languageColors: Record<string, string> = {
  Python: '#3572A5',
  'C++': '#f34b7d',
  C: '#555555',
  MATLAB: '#e16737',
  Assembly: '#6E4C13',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#663399',
  'Jupyter Notebook': '#DA5B0B',
  Shell: '#89e051',
  CMake: '#DA3434',
  Java: '#b07219',
  Kotlin: '#A97BFF',
  Rust: '#dea584',
  Go: '#00ADD8',
  Dart: '#00B4AB',
}
