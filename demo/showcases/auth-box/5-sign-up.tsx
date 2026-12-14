import { useState, type FormEvent } from 'react'
import { AuthBox, Button, CheckboxInput, Field, SecretInput, StringInput } from '@odium-ui/react'

export default function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [terms, setTerms] = useState(false)
  const [sent, setSent] = useState(false)

  function create(event: FormEvent) {
    event.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <AuthBox
        level={4}
        title="Check your inbox"
        subtitle={
          <>
            We sent a confirmation link to <strong>{email}</strong>. Open it to activate your account.
          </>
        }
      >
        <Button soft main>
          Resend the email
        </Button>
        <Button onClick={() => setSent(false)}>Use another email</Button>
      </AuthBox>
    )
  }

  return (
    <AuthBox level={4} title="Create your account" subtitle="Start with a free workspace.">
      <form className="form" onSubmit={create}>
        <Field label="Full name">
          <StringInput value={name} onChange={setName} autoComplete="name" required />
        </Field>
        <Field label="Email">
          <StringInput value={email} onChange={setEmail} type="email" autoComplete="username" required />
        </Field>
        <Field label="Password" hint="At least 8 characters">
          <SecretInput value={password} onChange={setPassword} autoComplete="new-password" minLength={8} required />
        </Field>
        <Field>
          <CheckboxInput value={terms} onChange={setTerms} required>
            I agree to the <a href="#/sign-up">terms</a> and the <a href="#/sign-up">privacy policy</a>.
          </CheckboxInput>
        </Field>
        <Button type="submit" main plain>
          Create account
        </Button>
      </form>
      <p className="text muted small center">
        Already have an account? <a href="#/sign-in">Sign in</a>
      </p>
    </AuthBox>
  )
}
