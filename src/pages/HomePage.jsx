import { useState } from 'react'
import SiteFooter from '../components/SiteFooter.jsx'
import { useProfile } from '../features/profile/useProfile.js'
import RecentPdfs from '../features/upload/RecentPdfs.jsx'
import UploadArea from '../features/upload/UploadArea.jsx'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 5 || hour >= 17) return 'Good evening'
  return hour < 12 ? 'Good morning' : 'Good afternoon'
}

/** The start page after login: upload a PDF or go back to a recent one. */
export default function HomePage() {
  const { settings } = useProfile()
  const [greeting] = useState(getGreeting)

  return (
    <div className="glass flex h-full flex-col overflow-y-auto rounded-2xl">
      <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-8 sm:py-12">
        <div className="mb-8">
          <p className="font-semibold text-accent wrap-anywhere">
            {settings.name ? `${greeting}, ${settings.name}` : greeting}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Which PDF do you want to ask?</h1>
        </div>
        <UploadArea />
        <RecentPdfs />
      </div>
      <SiteFooter />
    </div>
  )
}
