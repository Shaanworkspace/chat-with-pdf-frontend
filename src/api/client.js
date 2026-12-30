import { getActiveSession, getToken } from '../auth/token.js'

export const SESSION_EXPIRED = 'Your session expired. Log in again.'
const UNREACHABLE = 'Cannot reach the server. Check that the backend is running on port 8080.'
const BACKEND_NOT_CONFIGURED =
  'Backend URL is missing or invalid. Set VITE_BACKEND_URL to an absolute http(s) URL.'
const API_BASE_URL = (import.meta.env.VITE_BACKEND_URL || '').trim().replace(/\/+$/, '')

function isValidApiBaseUrl(value) {
  try {
    const { protocol } = new URL(value)
    return protocol === 'http:' || protocol === 'https:'
  } catch {
    return false
  }
}

/** An error whose message can be shown to the user as it is. */
export class ApiError extends Error {}

let handleSessionExpired = () => {}

/** AuthContext registers here, so the client can log out without knowing about React. */
export function onSessionExpired(handler) {
  handleSessionExpired = handler
}

/**
 * @param {string} path relative URL such as /api/chats
 * @param {Object} options
 * @param {string} options.fallback message to show when the backend gives no reason
 * @param {string} [options.method]
 * @param {Object} [options.json] sent as a JSON body
 * @param {FormData} [options.form] sent as multipart/form-data
 * @param {boolean} [options.isPublic] true for login and register, which need no token
 */
export async function request(path, { fallback, method = 'GET', json, form, isPublic = false }) {
  if (!isValidApiBaseUrl(API_BASE_URL)) {
    throw new ApiError(BACKEND_NOT_CONFIGURED)
  }

  const headers = {}
  if (json) headers['Content-Type'] = 'application/json'
  // No Content-Type for a form: the browser must add the multipart boundary itself.
  if (!isPublic && getToken()) headers.Authorization = `Bearer ${getToken()}`

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: json ? JSON.stringify(json) : form,
    })
  } catch {
    throw new ApiError(UNREACHABLE)
  }

  if (response.ok) {
    try {
      return await response.json()
    } catch {
      throw new ApiError(fallback)
    }
  }

  // The backend also sends 401 for other errors (400, 404, 409, 413, 500), because
  // Spring Security blocks its internal /error page. So a 401 only means "logged out"
  // when our own token is missing or expired.
  if (response.status === 401 && !isPublic && !getActiveSession()) {
    handleSessionExpired()
    throw new ApiError(SESSION_EXPIRED)
  }
  if (response.status === 502 || response.status === 504) throw new ApiError(UNREACHABLE)
  throw new ApiError((await readErrorMessage(response)) || fallback)
}

/** Error bodies may be empty or not JSON. */
async function readErrorMessage(response) {
  try {
    const { message } = await response.json()
    return typeof message === 'string' ? message : ''
  } catch {
    return ''
  }
}
