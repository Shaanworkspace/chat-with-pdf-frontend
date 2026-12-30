// The backend has no profile endpoint, so these settings live in this browser, per user.
const storageKey = (userId) => `chat-with-pdf.settings.${userId}`

/**
 * @typedef {Object} Settings
 * @property {string} name         shown in the app, '' until the user sets one
 * @property {string} color        an id from AVATAR_COLORS
 * @property {boolean} enterSends  false: Enter adds a line and Ctrl or Cmd + Enter sends
 * @property {boolean} opensPdf    show the PDF as soon as a chat opens, on wide screens
 * @property {boolean} largeText   larger text in conversations
 */

/** @type {Settings} */
const DEFAULTS = { name: '', color: 'blue', enterSends: true, opensPdf: false, largeText: false }

/** @returns {Settings} */
export function readSettings(userId) {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(storageKey(userId))) }
  } catch {
    return DEFAULTS
  }
}

/** @returns {boolean} false when the browser refused to store them */
export function saveSettings(userId, settings) {
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(settings))
    return true
  } catch {
    return false
  }
}
