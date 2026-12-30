import { useEffect, useRef, useState } from 'react'
import { MessageSquareText, TextSearch } from 'lucide-react'
import { useAuth } from '../../auth/useAuth.js'
import Tabs from '../../components/Tabs.jsx'
import { useEscape } from '../../components/useEscape.js'
import { useMediaQuery } from '../../components/useMediaQuery.js'
import PdfPanel from '../pdf/PdfPanel.jsx'
import { useProfile } from '../profile/useProfile.js'
import SearchPanel from '../search/SearchPanel.jsx'
import ChatHeader from './ChatHeader.jsx'
import ChatPanel from './ChatPanel.jsx'

const TABS = [
  { id: 'chat', label: 'Chat', icon: MessageSquareText },
  { id: 'search', label: 'Search', icon: TextSearch },
]

const CLOSED_PDF = { isOpen: false, sourceId: null, page: null, jump: 0 }

/** One open chat: the Chat and Search tabs, with the PDF beside them or over them. */
export default function ChatView({ chat }) {
  const { userId } = useAuth().session
  const [activeTab, setActiveTab] = useState('chat')
  const { settings } = useProfile()
  const isSideBySide = useMediaQuery('(min-width: 1280px)')
  const [pdf, setPdf] = useState({ ...CLOSED_PDF, isOpen: settings.opensPdf && isSideBySide })
  const isCovered = pdf.isOpen && !isSideBySide
  const panelRef = useRef(null)
  const returnFocusTo = useRef(null)

  function openPdf(sourceId = null, page = null) {
    if (!pdf.isOpen) returnFocusTo.current = document.activeElement
    // `jump` changes on every click, so the same page can be opened again.
    setPdf((current) => ({ isOpen: true, sourceId, page, jump: current.jump + 1 }))
  }

  function closePdf() {
    const focused = document.activeElement
    // Give focus back only if it would get lost with the panel.
    const losesFocus = focused === document.body || panelRef.current?.contains(focused)
    if (!losesFocus) returnFocusTo.current = null
    setPdf(CLOSED_PDF)
  }

  useEffect(() => {
    if (!pdf.isOpen) returnFocusTo.current?.focus()
  }, [pdf.isOpen])

  useEscape(pdf.isOpen, closePdf)

  const panels = {
    chat: (
      <ChatPanel chatId={chat.chatSessionId} openSourceId={pdf.sourceId} onOpenSource={openPdf} />
    ),
    search: (
      <SearchPanel documentId={chat.documentId} openSourceId={pdf.sourceId} onOpenSource={openPdf} />
    ),
  }

  return (
    <div className="relative flex h-full gap-3">
      <section inert={isCovered} className="glass flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl">
        <ChatHeader
          chat={chat}
          isPdfOpen={pdf.isOpen}
          onTogglePdf={() => (pdf.isOpen ? closePdf() : openPdf())}
        >
          <Tabs idBase="chat-view" label="Chat or search" tabs={TABS} activeId={activeTab} onChange={setActiveTab} />
        </ChatHeader>
        <div className="relative min-h-0 flex-1">
          {/* Both tabs stay mounted, so typed text and scroll position survive switching. */}
          {TABS.map(({ id }) => (
            <div
              key={id}
              role="tabpanel"
              id={`chat-view-${id}`}
              aria-labelledby={`chat-view-${id}-tab`}
              className={`absolute inset-0 ${id === activeTab ? '' : 'invisible'}`}
            >
              {panels[id]}
            </div>
          ))}
        </div>
      </section>
      {pdf.isOpen && (
        <PdfPanel
          panelRef={panelRef}
          userId={userId}
          documentId={chat.documentId}
          title={chat.title}
          page={pdf.page}
          jump={pdf.jump}
          takesFocus={isCovered}
          onClose={closePdf}
        />
      )}
    </div>
  )
}
