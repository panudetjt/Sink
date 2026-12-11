import type { VerifyResponse } from '@/types'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server)
    return

  if (!to.path.startsWith('/dashboard'))
    return

  const tokenOnlyLogin = isTokenOnlyLogin(useRuntimeConfig().public.tokenOnlyLogin)
  const hashToken = tokenOnlyLogin ? getTokenFromHash(to.hash) : null

  // The URL fragment never reaches the server, so a `#token=` link signs in without
  // the token being requested or logged. Store it, then continue to the same page
  // without it.
  if (hashToken) {
    setAuthToken(hashToken)
    return navigateTo({ path: to.path, query: to.query, hash: '' }, { replace: true })
  }

  const { setAuthSession, clearAuthSession } = useAuthSession()

  try {
    // Token-only mode decides below where an unauthenticated visitor lands.
    const response = await useAPI<VerifyResponse>('/api/verify', { redirectToLogin: !tokenOnlyLogin })
    setAuthSession(response)

    if (to.path === '/dashboard/login')
      return navigateTo('/dashboard')
  }
  catch {
    clearAuthSession()

    if (tokenOnlyLogin) {
      // The login form is gone in this mode, so its route only bounces to the homepage.
      // That also catches API calls that signed the user out mid-session.
      if (to.path === '/dashboard/login') {
        window.location.replace('/')
        return false
      }
      // A failed navigation leaves the URL as it was, so a token that has just been
      // rejected would stay in the address bar. Reload the same URL without its
      // fragment; the next pass shows the 404 below.
      if (getTokenFromHash(to.redirectedFrom?.hash)) {
        window.location.replace(window.location.pathname + window.location.search)
        return false
      }
      throw createError({ statusCode: 404, statusMessage: 'Page Not Found', fatal: true })
    }

    if (to.path !== '/dashboard/login')
      return abortNavigation()
  }
})
