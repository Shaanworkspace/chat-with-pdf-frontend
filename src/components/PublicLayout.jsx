import { Outlet } from 'react-router'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'

/** Header and footer around the landing, login, register and not-found pages. */
export default function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <SiteFooter />
    </div>
  )
}
