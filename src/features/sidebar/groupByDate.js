const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Splits the list, newest first, into named groups. Empty groups are left out.
 * @param {import('./useChats.js').Chat[]} chats
 */
export function groupByDate(chats, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const groups = [
    { label: 'Today', from: today, chats: [] },
    { label: 'Yesterday', from: today - DAY_MS, chats: [] },
    { label: 'Last 7 days', from: today - 7 * DAY_MS, chats: [] },
    { label: 'Older', from: -Infinity, chats: [] },
  ]
  for (const chat of chats) {
    const uploadedAt = new Date(chat.createdAt).getTime()
    const group = groups.find(({ from }) => uploadedAt >= from) ?? groups.at(-1)
    group.chats.push(chat)
  }
  return groups.filter((group) => group.chats.length > 0)
}
