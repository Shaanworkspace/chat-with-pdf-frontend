import { useEffect, useRef, useState } from 'react'
import ErrorMessage from '../../components/ErrorMessage.jsx'
import Spinner from '../../components/Spinner.jsx'
import { useProfile } from '../profile/useProfile.js'
import AnswerMessage from './AnswerMessage.jsx'
import Composer from './Composer.jsx'
import ExampleQuestions from './ExampleQuestions.jsx'
import QuestionMessage from './QuestionMessage.jsx'
import WaitingAnswer from './WaitingAnswer.jsx'
import { useConversations } from './useConversations.js'
import { useStickToBottom } from './useStickToBottom.js'

export default function ChatPanel({ chatId, openSourceId, onOpenSource }) {
  const { settings } = useProfile()
  const { getConversation, openChat, reopenChat, ask, retry } = useConversations()
  const conversation = getConversation(chatId)
  const { status, messages, isAsking } = conversation
  const { scrollRef, handleScroll, stick } = useStickToBottom(conversation)
  const [draft, setDraft] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    openChat(chatId)
  }, [chatId, openChat])

  function sendDraft(question) {
    stick()
    ask(chatId, question)
    setDraft('')
  }

  function retryQuestion(message) {
    stick()
    retry(chatId, message)
  }

  function pickExample(question) {
    setDraft(question)
    inputRef.current.focus()
  }

  return (
    <div className="flex h-full flex-col">
      <div ref={scrollRef} onScroll={handleScroll} className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        <div className="mx-auto max-w-3xl">
          {status === 'loading' && (
            <p role="status" className="flex items-center gap-2 text-sm text-muted">
              <Spinner /> Loading the conversation
            </p>
          )}
          {status === 'error' && (
            <ErrorMessage onRetry={() => reopenChat(chatId)}>{conversation.error}</ErrorMessage>
          )}
          {status === 'ready' && (
            // This appears with the history already inside, so only new messages are announced.
            <div aria-live="polite" className={`space-y-6 ${settings.largeText ? 'text-lg' : ''}`}>
              {messages.length === 0 && <ExampleQuestions onPick={pickExample} />}
              {messages.map((message) =>
                message.role === 'user' ? (
                  <QuestionMessage
                    key={message.id}
                    message={message}
                    onRetry={isAsking ? undefined : () => retryQuestion(message)}
                  />
                ) : (
                  <AnswerMessage
                    key={message.id}
                    message={message}
                    openSourceId={openSourceId}
                    onOpenSource={onOpenSource}
                  />
                ),
              )}
              {isAsking && <WaitingAnswer />}
            </div>
          )}
        </div>
      </div>
      <Composer
        inputRef={inputRef}
        value={draft}
        onChange={setDraft}
        onSend={sendDraft}
        enterSends={settings.enterSends}
        canSend={status === 'ready' && !isAsking}
      />
    </div>
  )
}
