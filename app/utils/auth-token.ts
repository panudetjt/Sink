const TOKEN_KEY = 'SinkSiteToken'
const TOKEN_HASH_KEY = 'token'

export function getAuthToken() {
  if (!import.meta.client)
    return null

  return localStorage.getItem(TOKEN_KEY)
}

export function setAuthToken(token: string) {
  if (!import.meta.client)
    return

  localStorage.setItem(TOKEN_KEY, token)
}

export function removeAuthToken() {
  if (!import.meta.client)
    return

  localStorage.removeItem(TOKEN_KEY)
}

/** Reads the site token from a URL hash such as `#token=<NUXT_SITE_TOKEN>`. */
export function getTokenFromHash(hash: string | undefined): string | null {
  if (!hash?.startsWith('#'))
    return null

  return new URLSearchParams(hash.slice(1)).get(TOKEN_HASH_KEY) || null
}

/** The env override arrives as a string, so only an explicit `true` turns the mode on. */
export function isTokenOnlyLogin(value: unknown): boolean {
  return value === true || value === 'true'
}
