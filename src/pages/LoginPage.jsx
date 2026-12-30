import { login } from '../api/auth.js'
import AuthForm from '../auth/AuthForm.jsx'
import TextLink from '../components/TextLink.jsx'

const checkPassword = (password) => (password ? '' : 'Enter your password.')

export default function LoginPage() {
  return (
    <AuthForm
      key="login"
      title="Log in"
      submitLabel="Log in"
      pendingLabel="Logging in"
      passwordAutoComplete="current-password"
      submit={login}
      checkPassword={checkPassword}
      footer={
        <>
          No account yet? <TextLink to="/register">Create an account</TextLink>
        </>
      }
    />
  )
}
