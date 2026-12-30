import { Navigate, Outlet } from 'react-router'
import { useAuth } from './useAuth.js'

/** Pages that need a login. */
export function ProtectedRoute() {
  return useAuth().session ? <Outlet /> : <Navigate to="/login" replace />
}

/** Login and register. This also moves the user to / right after a successful login. */
export function GuestRoute() {
  return useAuth().session ? <Navigate to="/" replace /> : <Outlet />
}
