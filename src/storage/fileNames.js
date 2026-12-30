// The backend never returns the file name, so the browser remembers it per user and chat.
const storageKey = (userId) => `chat-with-pdf.names.${userId}`

/** @returns {Record<string, string>} file names by chatSessionId */
export function readFileNames(userId) {
  try {
    return JSON.parse(localStorage.getItem(storageKey(userId))) ?? {}
  } catch {
    return {}
  }
}

/** A failure here is ignored: the chat then shows its number instead of a name. */
export function saveFileName(userId, chatSessionId, name) {
  try {
    const names = { ...readFileNames(userId), [chatSessionId]: name }
    localStorage.setItem(storageKey(userId), JSON.stringify(names))
  } catch (error) {
    console.warn('Could not save the file name.', error)
  }
}
