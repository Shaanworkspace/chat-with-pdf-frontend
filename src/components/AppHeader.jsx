import { Menu } from 'lucide-react'
import AccountMenu from '../features/profile/AccountMenu.jsx'
import Logo from './Logo.jsx'

/** @param {{ onOpenMenu?: () => void, isMenuOpen: boolean }} props without `onOpenMenu` there is no menu button */
export default function AppHeader({ onOpenMenu, isMenuOpen }) {
  return (
    <header
      inert={isMenuOpen}
      className="glass relative z-20 flex h-15 shrink-0 items-center gap-2 rounded-2xl pr-2.5 pl-2 md:pl-4"
    >
      {onOpenMenu && (
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          onClick={onOpenMenu}
          className="flex size-10 items-center justify-center rounded-xl hover:bg-accent/8"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      )}
      <Logo />
      <AccountMenu />
    </header>
  )
}
