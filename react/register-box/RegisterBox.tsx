// Create an account with an email — plus a name, a password and a consent
// when asked. The box validates the fields and calls `onSubmit`; the app
// creates the account and drives the result: `loading`, `error`, `errors`
// (an email already taken…), then `sent` once the confirmation email is
// on its way. From there the user can resend it (`onResend`, after a delay)
// or go back to change the email.
import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { fill, format, registerLabels, type RegisterLabels } from '../../utils'
import { AuthBox, type AuthBoxProps } from '../auth-box/AuthBox'
import { Button } from '../button/Button'
import { CheckboxInput } from '../checkbox-input/CheckboxInput'
import { Field } from '../field/Field'
import { SecretInput } from '../secret-input/SecretInput'
import { StringInput } from '../string-input/StringInput'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'
import { useCountdown } from '../_internal/useCountdown'
import { useStepFocus } from '../_internal/useStepFocus'

export type RegisterAccount = { email: string; name?: string; password?: string }

export type RegisterBoxProps = Omit<AuthBoxProps, 'title' | 'onSubmit' | 'children'> & {
  title?: string
  loading?: boolean
  errors?: { name?: string; email?: string; password?: string }
  // Also ask for a name.
  name?: boolean
  // Also ask for a password (its minimum length: `passwordMinLength`).
  password?: boolean
  passwordMinLength?: number
  // A required consent checkbox: its label (with links to the terms).
  terms?: ReactNode
  // Seconds before the confirmation email can be sent again.
  resendDelay?: number
  labels?: Partial<RegisterLabels>
  email?: string
  defaultEmail?: string
  onEmailChange?: (email: string) => void
  // The confirmation email is sent.
  sent?: boolean
  defaultSent?: boolean
  onSentChange?: (sent: boolean) => void
  // Other ways in (single sign-on buttons…), after an "or".
  providers?: ReactNode
  onSubmit?: (account: RegisterAccount) => void
  onResend?: (account: { email: string }) => void
}

export function RegisterBox({
  title = 'Create your account',
  subtitle,
  icon,
  level = 1,
  loading,
  error,
  notice,
  errors,
  name,
  password,
  passwordMinLength = 8,
  terms,
  resendDelay = 30,
  labels,
  email: emailProp,
  defaultEmail = '',
  onEmailChange,
  sent: sentProp,
  defaultSent = false,
  onSentChange,
  providers,
  onSubmit,
  onResend,
  ...props
}: RegisterBoxProps) {
  const [email, setEmail] = useControllable(emailProp, defaultEmail, onEmailChange)
  const [sent, setSent] = useControllable(sentProp, defaultSent, onSentChange)
  const [fullName, setFullName] = useState('')
  const [secret, setSecret] = useState('')
  const [accepted, setAccepted] = useState(false)
  const text = { ...registerLabels, ...labels }
  const countdown = useCountdown(resendDelay, sent)

  // A new step: the countdown restarts, the focus follows, so it's announced.
  const root = useRef<HTMLElement>(null)
  const [step, setStep] = useState(sent)
  if (step !== sent) {
    setStep(sent)
    if (sent) countdown.start()
    else countdown.stop()
  }
  useStepFocus(sent, root, (now) => (now ? '.auth-box_title' : 'input'))

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (loading) return
    onSubmit?.({ email, ...(name && { name: fullName }), ...(password && { password: secret }) })
  }

  const resend = () => {
    if (loading || countdown.remaining > 0) return
    onResend?.({ email })
    countdown.start()
  }

  if (sent) {
    return (
      <AuthBox
        ref={root}
        title={text.sentTitle}
        icon={<Icon name="mail" />}
        level={level}
        error={error}
        notice={notice}
        {...props}
      >
        <p className="auth-box_text">
          {fill(text.sentText, { email }).map((part, index) =>
            part.value ? <strong key={index}>{part.text}</strong> : part.text,
          )}
        </p>
        <div className="auth-box_actions">
          <Button
            soft
            main
            aria-disabled={loading || countdown.remaining > 0 || undefined}
            aria-busy={loading || undefined}
            iconLeft={loading && <Icon name="spinner" />}
            onClick={resend}
          >
            {countdown.remaining > 0 ? format(text.resendIn, { seconds: countdown.remaining }) : text.resend}
          </Button>
          <Button onClick={() => setSent(false)}>{text.back}</Button>
        </div>
      </AuthBox>
    )
  }

  return (
    <AuthBox
      ref={root}
      title={title}
      subtitle={subtitle}
      icon={icon}
      level={level}
      error={error}
      notice={notice}
      {...props}
    >
      <form className="form auth-box_form" aria-busy={loading || undefined} onSubmit={submit}>
        {name && (
          <Field label={text.name} error={errors?.name}>
            <StringInput value={fullName} onChange={setFullName} autoComplete="name" required readOnly={loading} />
          </Field>
        )}
        <Field label={text.email} error={errors?.email}>
          <StringInput
            value={email}
            onChange={setEmail}
            type="email"
            autoComplete={password ? 'username' : 'email'}
            required
            readOnly={loading}
          />
        </Field>
        {password && (
          <Field
            label={text.password}
            hint={format(text.passwordHint, { min: passwordMinLength })}
            error={errors?.password}
          >
            <SecretInput
              value={secret}
              onChange={setSecret}
              autoComplete="new-password"
              required
              minLength={passwordMinLength}
              revealLabel={text.reveal}
              readOnly={loading}
            />
          </Field>
        )}
        {/* Consent: required, its label is `terms` (with links to the terms). */}
        {terms && (
          <Field>
            <CheckboxInput value={accepted} onChange={setAccepted} required disabled={loading}>
              {terms}
            </CheckboxInput>
          </Field>
        )}
        <Button
          className="auth-box_submit"
          type="submit"
          main
          plain
          aria-disabled={loading || undefined}
          aria-busy={loading || undefined}
          iconLeft={loading && <Icon name="spinner" />}
        >
          {loading ? text.submitting : text.submit}
        </Button>
      </form>
      {providers && (
        <>
          <p className="auth-box_divider">{text.or}</p>
          <div className="auth-box_providers">{providers}</div>
        </>
      )}
    </AuthBox>
  )
}
