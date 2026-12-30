import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AuthProvider } from './auth/AuthContext.jsx'
import { GuestRoute, ProtectedRoute } from './auth/ProtectedRoute.jsx'
import { useAuth } from './auth/useAuth.js'
import AppLayout from './components/AppLayout.jsx'
import Backdrop from './components/Backdrop.jsx'
import PublicLayout from './components/PublicLayout.jsx'
import ChatPage from './pages/ChatPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

/** Visitors get the landing page at /, unless they were just logged out by an expired token. */
function VisitorHome() {
  return useAuth().notice ? <Navigate to="/login" replace /> : <LandingPage />
}

function AppRoutes() {
  const { session } = useAuth()

  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          {session && <Route path="/" element={<HomePage />} />}
          <Route path="/chats/:chatSessionId" element={<ChatPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>
      <Route element={<PublicLayout />}>
        {!session && <Route path="/" element={<VisitorHome />} />}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Backdrop />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
