import { useState } from 'react'
import { Check } from 'lucide-react'
import { useAuth } from '../../auth/useAuth.js'
import Button from '../../components/Button.jsx'
import ErrorMessage from '../../components/ErrorMessage.jsx'
import TextField from '../../components/TextField.jsx'
import Avatar from './Avatar.jsx'
import { AVATAR_COLORS } from './avatarColors.js'
import { useProfile } from './useProfile.js'

export default function ProfileForm() {
  const { session } = useAuth()
  const { settings, displayName, updateSettings } = useProfile()
  const [name, setName] = useState(settings.name)
  const [result, setResult] = useState('') // '', 'saved' or 'failed'
  const hasChanged = name.trim() !== settings.name

  function save(changes) {
    setResult(updateSettings(changes) ? 'saved' : 'failed')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!hasChanged) return
    setName(name.trim())
    save({ name: name.trim() })
  }

  return (
    <div>
      <div className="flex items-center gap-5">
        <Avatar size="large" />
        <div className="min-w-0">
          <p className="truncate text-xl font-semibold tracking-tight">{displayName}</p>
          {session.email && <p className="truncate text-muted">{session.email}</p>}
        </div>
      </div>

      <fieldset className="mt-7">
        <legend className="text-sm font-semibold">Avatar color</legend>
        <div className="mt-2.5 flex gap-3">
          {AVATAR_COLORS.map(({ id, label, value }) => (
            <label
              key={id}
              title={label}
              style={{ backgroundColor: value }}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input
                type="radio"
                name="avatar-color"
                aria-label={label}
                checked={settings.color === id}
                onChange={() => save({ color: id })}
                className="sr-only"
              />
              {settings.color === id && <Check size={18} aria-hidden="true" />}
            </label>
          ))}
        </div>
      </fieldset>

      <form onSubmit={handleSubmit} className="mt-7 flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1 basis-56">
          <TextField
            label="Name"
            autoComplete="name"
            maxLength={40}
            placeholder={displayName}
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setResult('')
            }}
          />
        </div>
        <Button type="submit" disabled={!hasChanged} className="min-h-11">
          Save name
        </Button>
      </form>

      <p role="status" className="mt-3 text-sm text-muted">
        {result === 'saved' ? 'Saved in this browser.' : 'Your name and color are kept in this browser only.'}
      </p>
      {result === 'failed' && (
        <ErrorMessage className="mt-2">This browser did not allow saving. The change lasts until you reload.</ErrorMessage>
      )}
    </div>
  )
}
