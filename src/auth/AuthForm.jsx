import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Button from '../components/Button.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import TextField from '../components/TextField.jsx'
import { useAuth } from './useAuth.js'

/**
 * The form shared by login and register.
 * @param {Object} props
 * @param {(email: string, password: string) => Promise<{ token: string }>} props.submit
 * @param {(password: string) => string} props.checkPassword returns an error text or ''
 */
export default function AuthForm({
  title,
  submitLabel,
  pendingLabel,
  passwordHint,
  passwordAutoComplete,
  submit,
  checkPassword,
  footer,
}) {
  const { logIn, notice } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending) return

    const errors = {
      email: email.trim() ? '' : 'Enter your email.',
      password: checkPassword(password),
    }
    setFieldErrors(errors)
    setFormError('')
    if (errors.email || errors.password) return

    setPending(true)
    try {
      const { token } = await submit(email.trim(), password)
      logIn(token, email.trim()) // GuestRoute now redirects to /
    } catch (error) {
      setFormError(error.message)
    } finally {
      setPending(false)
    }
  }

  const PasswordIcon = showPassword ? EyeOff : Eye

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="glass w-full max-w-md rounded-3xl p-7 sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>

        {notice && (
          <p role="status" className="mt-6 border-l-2 border-accent pl-3 text-sm">
            {notice}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={fieldErrors.email}
          />
          <TextField
            label="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete={passwordAutoComplete}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            hint={passwordHint}
            error={fieldErrors.password}
          >
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-md text-muted hover:text-ink"
            >
              <PasswordIcon size={18} aria-hidden="true" />
            </button>
          </TextField>

          {formError && <ErrorMessage>{formError}</ErrorMessage>}

          <Button type="submit" disabled={pending} className="w-full">
            {pending ? pendingLabel : submitLabel}
          </Button>
        </form>

        <p className="mt-6 text-sm text-muted">{footer}</p>
      </div>
    </main>
  )
}
