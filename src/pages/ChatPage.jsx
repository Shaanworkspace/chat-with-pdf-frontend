import { useParams } from 'react-router'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Spinner from '../components/Spinner.jsx'
import TextLink from '../components/TextLink.jsx'
import ChatView from '../features/chat/ChatView.jsx'
import { useChats } from '../features/sidebar/useChats.js'

export default function ChatPage() {
  const { chatSessionId } = useParams()
  const { chats, error, reload } = useChats()

  // "Not found" is only certain once the list has loaded.
  if (!chats) {
    return (
      <div className="glass h-full rounded-2xl p-8">
        {error ? <ErrorMessage onRetry={reload}>{error}</ErrorMessage> : <Spinner size={20} />}
      </div>
    )
  }

  const chat = chats.find((item) => String(item.chatSessionId) === chatSessionId)
  if (!chat) {
    return (
      <div className="glass h-full rounded-2xl p-8">
        <h1 className="text-2xl font-semibold tracking-tight">This chat was not found</h1>
        <p className="mt-3">
          <TextLink to="/">Go to the home page</TextLink>
        </p>
      </div>
    )
  }

  // The key gives every chat its own tabs, typed text and PDF panel.
  return <ChatView key={chat.chatSessionId} chat={chat} />
}
