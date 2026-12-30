import { useAuth } from '../auth/useAuth.js'
import Button from '../components/Button.jsx'
import Preferences from '../features/profile/Preferences.jsx'
import ProfileForm from '../features/profile/ProfileForm.jsx'
import StoredPdfs from '../features/profile/StoredPdfs.jsx'

const timeFormat = new Intl.DateTimeFormat(undefined, { timeStyle: 'short' })

function Section({ title, text, children }) {
  return (
    <section className="grid gap-4 border-t border-line py-8 lg:grid-cols-[13rem_1fr] lg:gap-10">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      <div className="min-w-0 rounded-2xl border border-line bg-white/85 p-5 sm:p-6">{children}</div>
    </section>
  )
}

export default function ProfilePage() {
  const { session, logOut } = useAuth()

  return (
    <div className="glass h-full overflow-y-auto rounded-2xl">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-12">
        <h1 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Profile settings</h1>
        <Section title="Profile" text="How you appear in the app.">
          <ProfileForm />
        </Section>
        <Section title="Preferences" text="How chats behave. Changes apply right away.">
          <Preferences />
        </Section>
        <Section title="Storage" text="Files kept on this device.">
          <StoredPdfs userId={session.userId} />
        </Section>
        <Section title="Session" text="For your safety, a login lasts 1 hour.">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-medium">Logged in until {timeFormat.format(session.expiresAt)}</p>
            <Button variant="quiet" onClick={logOut}>
              Log out
            </Button>
          </div>
        </Section>
      </div>
    </div>
  )
}
