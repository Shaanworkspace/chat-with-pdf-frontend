import { useCallback, useMemo, useRef, useState } from 'react'
import { askQuestion } from '../../api/ask.js'
import { getMessages } from '../../api/chats.js'
import { ConversationsContext } from './useConversations.js'

/** @type {import('./useConversations.js').Conversation} */
const NEW_CONVERSATION = { status: 'loading', error: '', messages: [], isAsking: false }

let lastMessageId = 0
const withId = (message) => ({ ...message, id: ++lastMessageId })

/**
 * Keeps every opened conversation by chat id, above the chat page. So a late answer
 * always lands in the chat it belongs to, even if the user has switched to another one.
 */
export function ConversationsProvider({ children }) {
  const [conversations, setConversations] = useState({})
  const openedChats = useRef(new Set())
  const askingChats = useRef(new Set())

  /** `change` gets the current conversation and returns the fields to replace. */
  const update = useCallback((chatId, change) => {
    setConversations((all) => {
      const current = all[chatId] ?? NEW_CONVERSATION
      return { ...all, [chatId]: { ...current, ...change(current) } }
    })
  }, [])

  /**
   * Loads the history once. It is not loaded again after a question, because
   * the backend does not save "not found" answers and they would disappear.
   */
  const openChat = useCallback(
    (chatId) => {
      if (openedChats.current.has(chatId)) return
      openedChats.current.add(chatId)

      getMessages(chatId).then(
        (history) => {
          const messages = history.map(withId)
          update(chatId, () => ({ status: 'ready', messages }))
        },
        (error) => {
          openedChats.current.delete(chatId)
          update(chatId, () => ({ status: 'error', error: error.message }))
        },
      )
    },
    [update],
  )

  const reopenChat = useCallback(
    (chatId) => {
      update(chatId, () => ({ status: 'loading' }))
      openChat(chatId)
    },
    [openChat, update],
  )

  const send = useCallback(
    async (chatId, question) => {
      // One question at a time: parallel questions in a chat conflict in the backend.
      if (askingChats.current.has(chatId)) return
      askingChats.current.add(chatId)

      update(chatId, ({ messages }) => ({
        isAsking: true,
        // A retried question moves to the end instead of appearing twice.
        messages: [...messages.filter((message) => message.id !== question.id), question],
      }))

      try {
        const { text, citations } = await askQuestion(chatId, question.text)
        const answer = withId({ role: 'assistant', text, citations: citations ?? [] })
        update(chatId, ({ messages }) => ({ messages: [...messages, answer] }))
      } catch (error) {
        update(chatId, ({ messages }) => ({
          messages: messages.map((message) =>
            message.id === question.id ? { ...message, error: error.message } : message,
          ),
        }))
      } finally {
        askingChats.current.delete(chatId)
        update(chatId, () => ({ isAsking: false }))
      }
    },
    [update],
  )

  const value = useMemo(
    () => ({
      getConversation: (chatId) => conversations[chatId] ?? NEW_CONVERSATION,
      openChat,
      reopenChat,
      ask: (chatId, text) => send(chatId, withId({ role: 'user', text, citations: [] })),
      retry: (chatId, question) => send(chatId, { ...question, error: undefined }),
    }),
    [conversations, openChat, reopenChat, send],
  )

  return <ConversationsContext value={value}>{children}</ConversationsContext>
}
