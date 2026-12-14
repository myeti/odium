import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AuthBox, Button, Field, StringInput } from '@odium-ui/react'

export default function MagicLink() {
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [codeError, setCodeError] = useState<string>()
  const box = useRef<HTMLElement>(null)

  // The new step's title takes the focus: screen readers announce it.
  useEffect(() => {
    if (sent) box.current?.querySelector<HTMLElement>('.auth-box_title')?.focus()
  }, [sent])

  function send(event: FormEvent) {
    event.preventDefault()
    setSent(true)
  }

  function verify(event: FormEvent) {
    event.preventDefault()
    setCodeError(code === '123456' ? undefined : 'This code is incorrect.')
  }

  if (!sent) {
    return (
      <AuthBox level={4} title="Sign in with a link" subtitle="No password: we email you a link that signs you in.">
        <form className="form" onSubmit={send}>
          <Field label="Email">
            <StringInput value={email} onChange={setEmail} type="email" autoComplete="email" required />
          </Field>
          <Button type="submit" main plain>
            Send me a sign-in link
          </Button>
        </form>
      </AuthBox>
    )
  }

  return (
    <AuthBox
      ref={box}
      level={4}
      title="Check your inbox"
      subtitle={
        <>
          We sent a sign-in link to <strong>{email}</strong>.
        </>
      }
    >
      <form className="form" onSubmit={verify}>
        <Field label="Or enter the code from the email" hint="6 digits" error={codeError}>
          <StringInput
            value={code}
            onChange={setCode}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            pattern="[0-9]{6}"
            required
          />
        </Field>
        <Button type="submit" main plain>
          Verify
        </Button>
      </form>
      <hr className="divider" />
      <Button onClick={() => setSent(false)}>Use another email</Button>
    </AuthBox>
  )
}
