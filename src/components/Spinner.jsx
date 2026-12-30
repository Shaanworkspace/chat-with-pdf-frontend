import { LoaderCircle } from 'lucide-react'

export default function Spinner({ size = 16 }) {
  return <LoaderCircle size={size} className="shrink-0 animate-spin text-muted" aria-hidden="true" />
}
