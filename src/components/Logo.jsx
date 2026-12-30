import { Link } from 'react-router'
import { SITE_NAME } from '../site.js'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 rounded-lg">
      <img src="/favicon.svg" alt="" width="30" height="30" />
      <span className="text-lg font-bold tracking-tight">{SITE_NAME}</span>
    </Link>
  )
}
