import { register } from '../api/auth.js'
import AuthForm from '../auth/AuthForm.jsx'
import TextLink from '../components/TextLink.jsx'

function checkPassword(password) {
  if (password.length < 8) return 'Use at least 8 characters.'
  // BCrypt, which the backend uses, does not accept more than 72 bytes.
  if (new TextEncoder().encode(password).length > 72) return 'This password is too long.'
  return ''
}

export default function RegisterPage() {
  return (
    <AuthForm
      key="register"
      title="Create an account"
      submitLabel="Create account"
      pendingLabel="Creating account"
      passwordHint="At least 8 characters."
      passwordAutoComplete="new-password"
      submit={register}
      checkPassword={checkPassword}
      footer={
        <>
          Already have an account? <TextLink to="/login">Log in</TextLink>
        </>
      }
    />
  )
}
