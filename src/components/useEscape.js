import { useEffect, useRef } from 'react'

// Open panels, newest last. Escape closes only the newest one.
const openPanels = []

function handleKeyDown(event) {
  if (event.key === 'Escape' && !event.isComposing) openPanels.at(-1)?.current()
}

/** Calls `onEscape` when Escape is pressed while `isOpen` is true. */
export function useEscape(isOpen, onEscape) {
  const callback = useRef(onEscape)

  useEffect(() => {
    callback.current = onEscape
  }, [onEscape])

  useEffect(() => {
    if (!isOpen) return
    if (openPanels.length === 0) window.addEventListener('keydown', handleKeyDown)
    openPanels.push(callback)
    return () => {
      openPanels.splice(openPanels.indexOf(callback), 1)
      if (openPanels.length === 0) window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])
}
