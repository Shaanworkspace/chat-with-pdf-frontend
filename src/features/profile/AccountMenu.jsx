import { useEffect, useRef, useState } from 'react'
import { ChevronDown, LogOut, Settings } from 'lucide-react'
import { Link } from 'react-router'
import { useAuth } from '../../auth/useAuth.js'
import { useEscape } from '../../components/useEscape.js'
import Avatar from './Avatar.jsx'
import { useProfile } from './useProfile.js'

const ITEM =
  'flex min-h-10 w-full items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors hover:bg-accent/8'

/** The avatar in the header, with the way to the profile page and out of the app. */
export default function AccountMenu() {
  const { session, logOut } = useAuth()
  const { displayName } = useProfile()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)
  const buttonRef = useRef(null)

  useEscape(isOpen, () => {
    setIsOpen(false)
    buttonRef.current.focus()
  })

  useEffect(() => {
    if (!isOpen) return
    // Covers clicks outside and tabbing out.
    const closeIfOutside = (event) => {
      if (!containerRef.current.contains(event.target)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', closeIfOutside)
    document.addEventListener('focusin', closeIfOutside)
    return () => {
      document.removeEventListener('pointerdown', closeIfOutside)
      document.removeEventListener('focusin', closeIfOutside)
    }
  }, [isOpen])

  return (
    <div ref={containerRef} className="relative ml-auto">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Account menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full p-1 pr-2 transition-colors hover:bg-accent/8"
      >
        <Avatar />
        <span className="max-w-36 truncate text-sm font-semibold max-sm:hidden">{displayName}</span>
        <ChevronDown size={16} className="text-muted" aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-3 w-64 rounded-2xl border border-line bg-white p-2 shadow-xl shadow-accent/15">
          <div className="border-b border-line px-3 pt-2 pb-3">
            <p className="truncate font-semibold">{displayName}</p>
            {session.email && <p className="truncate text-sm text-muted">{session.email}</p>}
          </div>
          <div className="pt-2">
            <Link to="/profile" onClick={() => setIsOpen(false)} className={ITEM}>
              <Settings size={16} className="text-muted" aria-hidden="true" /> Profile settings
            </Link>
            <button type="button" onClick={logOut} className={ITEM}>
              <LogOut size={16} className="text-muted" aria-hidden="true" /> Log out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
