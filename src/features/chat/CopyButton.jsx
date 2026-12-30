import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'

const LABELS = { idle: 'Copy', copied: 'Copied', failed: 'Could not copy' }

export default function CopyButton({ text }) {
  const [state, setState] = useState('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2000)
    return () => clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const Icon = state === 'copied' ? Check : Copy

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-8 items-center gap-1.5 rounded-md text-sm text-muted transition-colors hover:text-ink"
    >
      <Icon size={14} aria-hidden="true" /> {LABELS[state]}
    </button>
  )
}
