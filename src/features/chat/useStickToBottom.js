import { useCallback, useLayoutEffect, useRef } from 'react'

const NEAR_BOTTOM_PX = 80

/** Scrolls to the newest content, but only if the reader has not scrolled up. */
export function useStickToBottom(content) {
  const scrollRef = useRef(null)
  const isStuck = useRef(true)

  useLayoutEffect(() => {
    const element = scrollRef.current
    if (element && isStuck.current) element.scrollTop = element.scrollHeight
  }, [content])

  const handleScroll = useCallback((event) => {
    const { scrollHeight, scrollTop, clientHeight } = event.currentTarget
    isStuck.current = scrollHeight - scrollTop - clientHeight < NEAR_BOTTOM_PX
  }, [])

  const stick = useCallback(() => {
    isStuck.current = true
  }, [])

  return { scrollRef, handleScroll, stick }
}
