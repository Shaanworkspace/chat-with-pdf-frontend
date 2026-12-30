import { createContext, use } from 'react'

export const AuthContext = createContext(null)

/** @returns {{ session: import('./token.js').Session | null, notice: string, logIn: (token: string, email: string) => void, logOut: () => void }} */
export function useAuth() {
  return use(AuthContext)
}
