import { useMemo, useState } from 'react'
import { readSettings, saveSettings } from '../../storage/settings.js'
import { ProfileContext } from './useProfile.js'

export function ProfileProvider({ userId, email, children }) {
  const [settings, setSettings] = useState(() => readSettings(userId))

  const value = useMemo(
    () => ({
      settings,
      displayName: settings.name || email.split('@')[0] || 'Your account',
      updateSettings(changes) {
        const next = { ...settings, ...changes }
        setSettings(next)
        return saveSettings(userId, next)
      },
    }),
    [settings, userId, email],
  )

  return <ProfileContext value={value}>{children}</ProfileContext>
}
