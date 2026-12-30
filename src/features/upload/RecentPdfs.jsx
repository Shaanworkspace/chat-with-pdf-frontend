import { ArrowRight, FileText } from 'lucide-react'
import { Link } from 'react-router'
import { formatDate } from '../../components/formatDate.js'
import { useChats } from '../sidebar/useChats.js'

const MAX_RECENT = 3

export default function RecentPdfs() {
  const { chats } = useChats()
  if (!chats?.length) return null // the sidebar shows the loading, error and empty states

  return (
    <section aria-labelledby="recent-title" className="mt-12">
      <h2 id="recent-title" className="text-lg font-semibold tracking-tight">
        Continue reading
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {chats.slice(0, MAX_RECENT).map((chat) => (
          <li key={chat.chatSessionId}>
            <Link
              to={`/chats/${chat.chatSessionId}`}
              className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-white/85 p-4 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <FileText size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{chat.title}</span>
                <span className="block text-xs text-muted">{formatDate(chat.createdAt)}</span>
              </span>
              <ArrowRight
                size={16}
                className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
