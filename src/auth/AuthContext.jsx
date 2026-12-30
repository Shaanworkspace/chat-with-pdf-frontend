import { useCallback, useEffect, useMemo, useState } from 'react'
import { SESSION_EXPIRED, onSessionExpired } from '../api/client.js'
import { clearToken, getActiveSession, getToken, saveToken } from './token.js'
import { AuthContext } from './useAuth.js'

/** Reads the stored token. A token that is still there but no longer valid has expired. */
function readStoredAuth() {
  const session = getActiveSession()
  return { session, notice: !session && getToken() ? SESSION_EXPIRED : '' }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readStoredAuth)

  const logIn = useCallback((token, email) => {
    saveToken(token, email)
    setAuth(readStoredAuth())
  }, [])

  const logOut = useCallback(() => {
    clearToken()
    setAuth({ session: null, notice: '' })
  }, [])

  useEffect(() => {
    onSessionExpired(() => {
      clearToken()
      setAuth({ session: null, notice: SESSION_EXPIRED })
    })

    // Logging in or out in another tab changes the shared token, so follow it here.
    const followOtherTabs = () => setAuth(readStoredAuth())
    window.addEventListener('storage', followOtherTabs)
    return () => window.removeEventListener('storage', followOtherTabs)
  }, [])

  const value = useMemo(() => ({ ...auth, logIn, logOut }), [auth, logIn, logOut])
  return <AuthContext value={value}>{children}</AuthContext>
}
