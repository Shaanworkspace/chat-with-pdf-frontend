import { request } from './client.js'

/**
 * @typedef {Object} Passage
 * @property {number} rank
 * @property {number} page       starts at 1 (a citation calls this pageNumber)
 * @property {number} chunkIndex starts at 0
 * @property {number | null} score
 * @property {string} text
 */

/** @param {string} documentId @param {string} question @returns {Promise<Passage[]>} at most 4 */
export function searchPassages(documentId, question) {
  return request('/api/search', {
    method: 'POST',
    json: { documentId, question },
    fallback: 'Could not search this PDF.',
  })
}
