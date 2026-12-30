import { createContext, use } from 'react'

export const ConversationsContext = createContext(null)

/**
 * @typedef {import('../../api/chats.js').ChatMessage & { id: number, error?: string }} Message
 * `error` is set on a question that got no answer
 */

/**
 * @typedef {Object} Conversation
 * @property {'loading' | 'ready' | 'error'} status of the history
 * @property {string} error why the history did not load
 * @property {Message[]} messages
 * @property {boolean} isAsking
 */

export function useConversations() {
  return use(ConversationsContext)
}
