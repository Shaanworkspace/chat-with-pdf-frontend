import { createContext, use } from 'react'

/** @typedef {import('../../api/chats.js').ChatSession & { title: string }} Chat */

export const ChatsContext = createContext(null)

/** @returns {{ chats: Chat[] | null, error: string, reload: () => void, addChat: (chat: import('../../api/chats.js').ChatSession) => void }} `chats` is null until the list has loaded */
export function useChats() {
  return use(ChatsContext)
}
