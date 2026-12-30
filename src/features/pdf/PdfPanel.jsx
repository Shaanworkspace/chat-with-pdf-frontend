import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import Spinner from '../../components/Spinner.jsx'
import { usePdfUrl } from './usePdfUrl.js'

/** Beside the chat on wide screens, over it on smaller ones. */
export default function PdfPanel({ panelRef, userId, documentId, title, page, jump, takesFocus, onClose }) {
  const { status, url } = usePdfUrl(userId, documentId)
  const closeButton = useRef(null)

  useEffect(() => {
    if (takesFocus) closeButton.current.focus()
  }, [takesFocus])

  return (
    <section
      ref={panelRef}
      aria-label="PDF"
      className="glass absolute inset-0 z-10 flex animate-panel-right flex-col overflow-hidden rounded-2xl max-xl:bg-white xl:static xl:w-[42%] xl:shrink-0"
    >
      <div className="flex min-h-14 items-center gap-3 border-b border-line pr-2 pl-4">
        <h2 className="min-w-0 truncate text-sm font-semibold" title={title}>
          {title}
        </h2>
        {page && <span className="highlight shrink-0">Page {page}</span>}
        <button
          ref={closeButton}
          type="button"
          aria-label="Close PDF"
          onClick={onClose}
          className="ml-auto flex size-10 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-accent/8 hover:text-ink"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {status === 'loading' && (
        <div role="status" aria-label="Loading the PDF" className="p-6">
          <Spinner size={20} />
        </div>
      )}
      {status === 'missing' && (
        <p className="p-6 text-muted">
          The PDF preview is only available in the browser where you uploaded it.
        </p>
      )}
      {status === 'ready' && (
        // PDF viewers read #page only when they load, so a new key forces a real jump.
        <iframe
          key={jump}
          src={`${url}#page=${page ?? 1}`}
          title={title}
          className="min-h-0 w-full flex-1"
        />
      )}
    </section>
  )
}
