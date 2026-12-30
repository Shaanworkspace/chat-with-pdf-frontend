import { FileText, PanelRight } from 'lucide-react'
import Button from '../../components/Button.jsx'
import { formatDateTime } from '../../components/formatDate.js'

/** The PDF name on the left, the tabs (children) and the PDF button on the right. */
export default function ChatHeader({ chat, isPdfOpen, onTogglePdf, children }) {
  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line bg-white/50 px-4 py-3 sm:px-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
        <FileText size={20} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1 basis-40">
        <h1 className="truncate text-lg leading-snug font-semibold tracking-tight" title={chat.title}>
          {chat.title}
        </h1>
        <p className="truncate text-sm text-muted">Uploaded {formatDateTime(chat.createdAt)}</p>
      </div>
      <div className="flex items-center justify-between gap-3 max-sm:w-full">
        {children}
        <Button variant="quiet" onClick={onTogglePdf} aria-expanded={isPdfOpen}>
          <PanelRight size={16} aria-hidden="true" /> {isPdfOpen ? 'Hide PDF' : 'Show PDF'}
        </Button>
      </div>
    </header>
  )
}
