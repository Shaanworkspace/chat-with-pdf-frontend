import { request } from './client.js'

/**
 * @typedef {Object} ChatSession
 * @property {number} chatSessionId
 * @property {string} documentId SHA-256 of the PDF, so the same file always has the same id
 * @property {string} createdAt  ISO date
 */

/**
 * @typedef {Object} Citation
 * @property {number} pageNumber starts at 1
 * @property {number} chunkIndex starts at 0
 */

/**
 * @typedef {Object} ChatMessage
 * @property {'user' | 'assistant'} role
 * @property {string} text
 * @property {Citation[]} citations
 */

/** @returns {Promise<ChatSession[]>} newest first */
export function listChats() {
  return request('/api/chats', { fallback: 'Could not load your PDFs.' })
}

/** @param {File} file @returns {Promise<ChatSession>} */
export function createChat(file) {
  const form = new FormData()
  form.append('file', file)
  return request('/api/chats/create', {
    method: 'POST',
    form,
    fallback: 'Could not process this PDF. Check that it is a text PDF under 3 MB.',
  })
}

/** @param {number} chatSessionId @returns {Promise<ChatMessage[]>} oldest first */
export function getMessages(chatSessionId) {
  return request(`/api/chats/${chatSessionId}/messages`, {
    fallback: 'Could not load this conversation.',
  })
}
