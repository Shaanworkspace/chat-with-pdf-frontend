import { ArrowUp } from 'lucide-react'
import Button from '../../components/Button.jsx'

export default function Composer({ inputRef, value, onChange, onSend, canSend, enterSends }) {
  const isReady = canSend && value.trim() !== ''

  function submit(event) {
    event.preventDefault()
    if (isReady) onSend(value.trim())
  }

  function handleKeyDown(event) {
    // isComposing: Enter is confirming a word in an input method, such as Hindi or Japanese.
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    if (enterSends ? !event.shiftKey : event.ctrlKey || event.metaKey) submit(event)
  }

  return (
    <form onSubmit={submit} className="px-3 pb-3 sm:px-8 sm:pb-3">
      <div className="mx-auto flex max-w-3xl items-end gap-2 rounded-2xl border border-line bg-white p-1.5 shadow-lg shadow-accent/8 transition-colors focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/15">
        <textarea
          ref={inputRef}
          rows={1}
          aria-label="Your question"
          placeholder="Ask about this PDF"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          className="field-sizing-content max-h-40 min-h-11 min-w-0 flex-1 resize-none bg-transparent px-3 py-2.5 leading-normal outline-none placeholder:text-muted"
        />
        <Button type="submit" disabled={!isReady} className="min-h-11">
          Ask <ArrowUp size={16} aria-hidden="true" />
        </Button>
      </div>
      <p className="mt-2 text-center text-xs text-muted max-sm:hidden">
        {enterSends ? 'Enter to ask, Shift + Enter for a new line' : 'Ctrl or Cmd + Enter to ask'}
      </p>
    </form>
  )
}
