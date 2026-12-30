import ButtonLink from './ButtonLink.jsx'
import Logo from './Logo.jsx'
import { PAGE_SECTIONS } from './pageSections.js'

/** The header of the public pages. The signed-in app has its own in AppHeader. */
export default function SiteHeader() {
  return (
    <div className="sticky top-0 z-30 px-3 pt-3 sm:px-6">
      <header className="glass mx-auto flex h-15 max-w-6xl items-center justify-between gap-4 rounded-2xl pr-2.5 pl-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {PAGE_SECTIONS.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} className="text-sm font-medium text-muted transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink to="/login" variant="quiet">
            Log in
          </ButtonLink>
          <ButtonLink to="/register" className="max-sm:hidden">
            Create account
          </ButtonLink>
        </div>
      </header>
    </div>
  )
}
