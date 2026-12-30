import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { listChats } from '../../api/chats.js'
import { readFileNames } from '../../storage/fileNames.js'
import { ChatsContext } from './useChats.js'

/** Loads the chat list once and shares it with the sidebar and the chat page. */
export function ChatsProvider({ userId, children }) {
  const [sessions, setSessions] = useState(null)
  const [error, setError] = useState('')
  const latestRequest = useRef(0)

  const load = useCallback(() => {
    const requestId = ++latestRequest.current
    // An older, slower response must not replace a newer list.
    const ifLatest = (apply) => (result) => requestId === latestRequest.current && apply(result)

    listChats().then(
      ifLatest((list) => setSessions(list)),
      ifLatest((loadError) => setError(loadError.message)),
    )
  }, [])

  const reload = useCallback(() => {
    setError('')
    load()
  }, [load])

  const addChat = useCallback(
    (session) => {
      // Show the new chat right away, then refresh the list from the backend.
      setSessions((current) => current && [session, ...current])
      reload()
    },
    [reload],
  )

  useEffect(() => {
    load()
  }, [load])

  const chats = useMemo(() => {
    if (!sessions) return null
    const names = readFileNames(userId)
    return sessions.map((session) => ({
      ...session,
      title: names[session.chatSessionId] ?? `PDF chat #${session.chatSessionId}`,
    }))
  }, [sessions, userId])

  const value = useMemo(() => ({ chats, error, reload, addChat }), [chats, error, reload, addChat])
  return <ChatsContext value={value}>{children}</ChatsContext>
}
