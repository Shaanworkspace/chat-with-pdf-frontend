import { useState } from 'react'
import { FileText, Search } from 'lucide-react'
import { NavLink } from 'react-router'
import ErrorMessage from '../../components/ErrorMessage.jsx'
import { formatDate } from '../../components/formatDate.js'
import Spinner from '../../components/Spinner.jsx'
import { groupByDate } from './groupByDate.js'
import { useChats } from './useChats.js'

const SHOW_FILTER_FROM = 5

export default function ChatList({ onNavigate }) {
  const { chats, error, reload } = useChats()
  const [filter, setFilter] = useState('')

  if (!chats) {
    if (error) return <ErrorMessage onRetry={reload} className="px-3 py-2">{error}</ErrorMessage>
    return (
      <p role="status" className="flex items-center gap-2 px-3 py-2 text-sm text-muted">
        <Spinner /> Loading your PDFs
      </p>
    )
  }

  if (chats.length === 0) {
    return <p className="px-3 py-2 text-sm text-muted">No PDFs yet. Upload one to start a chat.</p>
  }

  const search = filter.trim().toLowerCase()
  const groups = groupByDate(chats.filter((chat) => chat.title.toLowerCase().includes(search)))

  return (
    <>
      {chats.length >= SHOW_FILTER_FROM && (
        <div className="relative mb-3">
          <Search size={15} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="text"
            aria-label="Find a PDF by name"
            placeholder="Find a PDF"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="h-10 w-full rounded-xl border border-line bg-white/80 pr-3 pl-9 text-sm placeholder:text-muted"
          />
        </div>
      )}
      {groups.length === 0 && <p className="px-3 py-2 text-sm text-muted">No PDF has this name.</p>}
      {groups.map((group) => (
        <section key={group.label} aria-label={group.label} className="mb-4">
          <h3 className="px-3 pb-1.5 text-xs font-semibold text-muted">{group.label}</h3>
          <ul className="space-y-1">
            {group.chats.map((chat) => (
              <li key={chat.chatSessionId}>
                <ChatLink chat={chat} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}

function ChatLink({ chat, onNavigate }) {
  return (
    <NavLink
      to={`/chats/${chat.chatSessionId}`}
      onClick={onNavigate}
      title={chat.title}
      className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-white/80 aria-[current=page]:bg-white aria-[current=page]:shadow-sm aria-[current=page]:shadow-accent/15"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-aria-[current=page]:bg-accent group-aria-[current=page]:text-white">
        <FileText size={16} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">{chat.title}</span>
        <span className="block text-xs text-muted">{formatDate(chat.createdAt)}</span>
      </span>
    </NavLink>
  )
}
