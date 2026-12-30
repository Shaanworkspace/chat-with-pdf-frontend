import { Plus } from 'lucide-react'
import { useLocation } from 'react-router'
import ButtonLink from '../../components/ButtonLink.jsx'
import Spinner from '../../components/Spinner.jsx'
import { useUpload } from '../upload/useUpload.js'
import ChatList from './ChatList.jsx'

export default function Sidebar({ onNavigate }) {
  const { uploadingName, error } = useUpload()
  const { pathname } = useLocation()
  // The home page shows the upload itself, so only repeat it here on other pages.
  const isAwayFromUpload = pathname !== '/'

  return (
    <div className="flex h-full flex-col">
      <div className="px-3 pt-4 pb-2">
        <h2 className="px-3 py-1.5 font-semibold">Your PDFs</h2>
        <ButtonLink to="/" onClick={onNavigate} className="mt-3 w-full">
          <Plus size={16} aria-hidden="true" /> New PDF
        </ButtonLink>
        {isAwayFromUpload && uploadingName && (
          <p role="status" className="mt-3 flex items-start gap-2 px-3 text-sm text-muted">
            <Spinner /> Reading and indexing your PDF
          </p>
        )}
        {isAwayFromUpload && error && <p className="mt-3 px-3 text-sm text-danger">{error}</p>}
      </div>

      <nav aria-label="Your PDFs" className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
        <ChatList onNavigate={onNavigate} />
      </nav>
    </div>
  )
}
