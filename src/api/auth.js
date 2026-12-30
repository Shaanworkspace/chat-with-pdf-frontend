import { request } from './client.js'

/** @returns {Promise<{ token: string }>} */
export function login(email, password) {
  return request('/api/auth/login', {
    method: 'POST',
    json: { email, password },
    isPublic: true,
    fallback: 'Email or password is incorrect.',
  })
}

/** @returns {Promise<{ token: string }>} */
export function register(email, password) {
  return request('/api/auth/register', {
    method: 'POST',
    json: { email, password },
    isPublic: true,
    fallback: 'Could not create the account. This email may already be registered.',
  })
}
