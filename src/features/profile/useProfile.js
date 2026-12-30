import { createContext, use } from 'react'

export const ProfileContext = createContext(null)

/**
 * @returns {{
 *   settings: import('../../storage/settings.js').Settings,
 *   displayName: string,
 *   updateSettings: (changes: Partial<import('../../storage/settings.js').Settings>) => boolean,
 * }} `updateSettings` returns false when the browser could not store the change
 */
export function useProfile() {
  return use(ProfileContext)
}
