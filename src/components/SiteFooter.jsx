import { Link } from 'react-router'
import { useAuth } from '../auth/useAuth.js'
import { SITE_NAME, SITE_TAGLINE } from '../site.js'
import Logo from './Logo.jsx'
import { PAGE_SECTIONS } from './pageSections.js'

const CURRENT_YEAR = new Date().getFullYear()
const LINK = 'text-sm text-muted transition-colors hover:text-ink'

export default function SiteFooter() {
  const { session, logOut } = useAuth()

  return (
    <footer className="border-t border-line bg-white/60">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-muted">{SITE_TAGLINE}</p>
          </div>
          <div className="flex gap-16">
            {!session && (
              <nav aria-labelledby="footer-product">
                <h2 id="footer-product" className="text-sm font-semibold">
                  Product
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {PAGE_SECTIONS.map(({ id, label }) => (
                    <li key={id}>
                      <a href={`/#${id}`} className={LINK}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <nav aria-labelledby="footer-account">
              <h2 id="footer-account" className="text-sm font-semibold">
                Account
              </h2>
              <ul className="mt-3 space-y-2.5">
                {session ? (
                  <li>
                    <button type="button" onClick={logOut} className={LINK}>
                      Log out
                    </button>
                  </li>
                ) : (
                  <>
                    <li>
                      <Link to="/login" className={LINK}>
                        Log in
                      </Link>
                    </li>
                    <li>
                      <Link to="/register" className={LINK}>
                        Create account
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </nav>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {CURRENT_YEAR} {SITE_NAME}
          </p>
          <p>Answers are written by AI. Check the cited page.</p>
        </div>
      </div>
    </footer>
  )
}
