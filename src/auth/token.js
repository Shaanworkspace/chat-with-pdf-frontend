const STORAGE_KEY = 'chat-with-pdf.token'
const EMAIL_KEY = 'chat-with-pdf.email'

/**
 * @typedef {Object} Session
 * @property {string} userId    the JWT "sub" claim
 * @property {number} expiresAt milliseconds since 1970, from the JWT "exp" claim
 * @property {string} email     what the user logged in with, because the token does not contain it
 */

export function getToken() {
  return localStorage.getItem(STORAGE_KEY)
}

export function saveToken(token, email) {
  localStorage.setItem(STORAGE_KEY, token)
  localStorage.setItem(EMAIL_KEY, email)
}

export function clearToken() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(EMAIL_KEY)
}

/**
 * Reads the JWT payload. This does not verify the signature: only the backend can do that.
 * @returns {Session | null}
 */
export function readSession(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const { sub, exp } = JSON.parse(atob(payload))
    if (!sub || !Number.isFinite(exp)) return null
    return { userId: String(sub), expiresAt: exp * 1000, email: localStorage.getItem(EMAIL_KEY) ?? '' }
  } catch {
    return null
  }
}

/** @returns {Session | null} the stored session, or null when it is missing or expired */
export function getActiveSession() {
  const session = readSession(getToken())
  return session && session.expiresAt > Date.now() ? session : null
}
