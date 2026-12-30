import { delMany, entries, get, set } from 'idb-keyval'

// The backend never returns the PDF, so the browser keeps its own copy in IndexedDB.
const storageKey = (userId, documentId) => `pdf:${userId}:${documentId}`

/** Never throws: a full or blocked storage must not break the upload. */
export async function savePdf(userId, documentId, file) {
  try {
    await set(storageKey(userId, documentId), file)
  } catch (error) {
    console.warn('Could not keep a copy of the PDF in this browser.', error)
  }
}

/** @returns {Promise<Blob | null>} null when this browser has no copy */
export async function loadPdf(userId, documentId) {
  try {
    return (await get(storageKey(userId, documentId))) ?? null
  } catch {
    return null
  }
}

async function listPdfEntries(userId) {
  return (await entries()).filter(([key]) => String(key).startsWith(storageKey(userId, '')))
}

/** @returns {Promise<{ count: number, bytes: number }>} */
export async function measurePdfs(userId) {
  try {
    const files = await listPdfEntries(userId)
    return { count: files.length, bytes: files.reduce((sum, [, file]) => sum + file.size, 0) }
  } catch {
    return { count: 0, bytes: 0 }
  }
}

/** Removes this user's copies from the browser. The chats stay on the backend. */
export async function removePdfs(userId) {
  const files = await listPdfEntries(userId)
  await delMany(files.map(([key]) => key))
}
