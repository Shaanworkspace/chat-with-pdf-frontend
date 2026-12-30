import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Outlet } from 'react-router'
import { useAuth } from '../auth/useAuth.js'
import { ConversationsProvider } from '../features/chat/ConversationsProvider.jsx'
import { ProfileProvider } from '../features/profile/ProfileProvider.jsx'
import { ChatsProvider } from '../features/sidebar/ChatsProvider.jsx'
import Sidebar from '../features/sidebar/Sidebar.jsx'
import { UploadProvider } from '../features/upload/UploadProvider.jsx'
import AppHeader from './AppHeader.jsx'
import { useEscape } from './useEscape.js'
import { useMediaQuery } from './useMediaQuery.js'

/** Everything behind the login. The key gives each user a fresh start. */
export default function AppLayout() {
  const { userId, email } = useAuth().session

  return (
    <ChatsProvider key={userId} userId={userId}>
      <UploadProvider userId={userId}>
        <ConversationsProvider>
          <ProfileProvider userId={userId} email={email}>
            <Shell />
          </ProfileProvider>
        </ConversationsProvider>
      </UploadProvider>
    </ChatsProvider>
  )
}

/** The sidebar next to the page. Below 768px the sidebar becomes a drawer. */
function Shell() {
  const hasRoom = useMediaQuery('(min-width: 768px)')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isDrawerOpen = isMenuOpen && !hasRoom
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  return (
    <div className="flex h-dvh flex-col gap-3 p-2 sm:p-3">
      <AppHeader isMenuOpen={isDrawerOpen} onOpenMenu={hasRoom ? undefined : () => setIsMenuOpen(true)} />
      {isDrawerOpen && <Drawer onClose={closeMenu} />}
      <div inert={isDrawerOpen} className="flex min-h-0 flex-1 gap-3">
        {hasRoom && (
          <aside className="glass w-68 shrink-0 overflow-hidden rounded-2xl">
            <Sidebar />
          </aside>
        )}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function Drawer({ onClose }) {
  const closeButton = useRef(null)
  useEscape(true, onClose)

  useEffect(() => {
    closeButton.current.focus()
    return () => document.querySelector('[aria-label="Open menu"]')?.focus()
  }, [])

  return (
    <div className="fixed inset-0 z-30 flex">
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="glass relative m-2 w-72 max-w-[85%] animate-panel-left overflow-hidden rounded-2xl bg-white/90"
      >
        <Sidebar onNavigate={onClose} />
        <button
          ref={closeButton}
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-xl text-muted hover:bg-page hover:text-ink"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </aside>
      {/* A click beside the drawer closes it. Keyboard users have Escape and the close button. */}
      <div className="absolute inset-0 -z-10 bg-ink/25 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
    </div>
  )
}
