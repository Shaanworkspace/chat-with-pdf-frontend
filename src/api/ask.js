import { request } from './client.js'

/**
 * @typedef {Object} Answer
 * @property {string} text
 * @property {import('./chats.js').Citation[]} citations empty when the PDF has no supported answer
 */

/** @param {number} chatSessionId @param {string} question @returns {Promise<Answer>} */
export function askQuestion(chatSessionId, question) {
  return request('/api/ask', {
    method: 'POST',
    json: { chatSessionId, question },
    fallback: 'Could not get an answer. Try again.',
  })
}
