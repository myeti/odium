import { useState, type FormEvent } from 'react'
import { AuthBox, Button, Field, SecretInput, toast } from '@odium-ui/react'

export default function NewPassword() {
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')

  function change(event: FormEvent) {
    event.preventDefault()
    toast.success('Password changed')
  }

  return (
    <AuthBox
      level={4}
      title="Choose a new password"
      subtitle="For ada@odium.dev. You’ll stay signed in on this device."
    >
      <form className="form" onSubmit={change}>
        <Field label="New password" hint="At least 10 characters">
          <SecretInput value={password} onChange={setPassword} autoComplete="new-password" required minLength={10} />
        </Field>
        <Field
          label="Confirm it"
          error={confirmation && confirmation !== password ? 'The passwords differ.' : undefined}
        >
          <SecretInput value={confirmation} onChange={setConfirmation} autoComplete="new-password" required />
        </Field>
        <Button type="submit" main plain>
          Change my password
        </Button>
      </form>
      <p className="text muted small center">
        <a href="#/sign-in">Back to sign in</a>
      </p>
    </AuthBox>
  )
}
