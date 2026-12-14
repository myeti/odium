import { useState, type FormEvent } from 'react'
import { KeyRound } from 'lucide-react'
import { Announcement, AuthBox, Button, CheckboxInput, Field, Loader, SecretInput, StringInput } from '@odium-ui/react'

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>()

  function signIn(event: FormEvent) {
    event.preventDefault()
    if (loading) return
    setLoading(true)
    setError(undefined)
  }

  return (
    <AuthBox level={4} title="Sign in" subtitle="Welcome back to mission control.">
      {error && (
        <Announcement danger soft urgent>
          {error}
        </Announcement>
      )}
      <form className="form" onSubmit={signIn}>
        <Field label="Email">
          <StringInput
            value={email}
            onChange={setEmail}
            type="email"
            autoComplete="username"
            required
            readOnly={loading}
          />
        </Field>
        <Field label="Password">
          <SecretInput
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
            required
            readOnly={loading}
          />
        </Field>
        <div className="stack row between">
          <CheckboxInput value={remember} onChange={setRemember} label="Remember me" />
          <a href="#/magic-link">Forgot password?</a>
        </div>
        <Button type="submit" main plain aria-busy={loading || undefined}>
          {loading ? <Loader size="small" label="Signing in…" /> : 'Sign in'}
        </Button>
      </form>
      <p className="divider">or</p>
      <Button soft iconLeft={<KeyRound />}>
        Continue with single sign-on
      </Button>
      <p className="text muted small center">
        No account yet? <a href="#/sign-up">Create one</a>
      </p>
    </AuthBox>
  )
}
