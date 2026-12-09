// Sign in without a password: the user gives an email, the app sends a link
// (`onSubmit`), then sets `sent`. With `otp`, the email also carries a code
// to type instead (`onVerify`): for another device, or a link that can't be
// opened. The app drives the result: `loading` while it waits, `error` /
// `errors.code` for a wrong or expired code, `notice` for a new email sent.
// The email can be sent again after a delay (`onResend`), or changed.
import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { codeSchema, fill, format, magicLinkLabels, type MagicLinkLabels } from '../../utils'
import { AuthBox, type AuthBoxProps } from '../auth-box/AuthBox'
import { Button } from '../button/Button'
import { Field } from '../field/Field'
import { StringInput } from '../string-input/StringInput'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'
import { useCountdown } from '../_internal/useCountdown'
import { useStepFocus } from '../_internal/useStepFocus'

export type MagicLinkBoxProps = Omit<AuthBoxProps, 'title' | 'onSubmit' | 'children'> & {
  title?: string
  loading?: boolean
  errors?: { email?: string; code?: string }
  // A code in the email, to type instead of opening the link: `true` for 6
  // digits, or its length.
  otp?: boolean | number
  // Seconds before a new email can be sent.
  resendDelay?: number
  labels?: Partial<MagicLinkLabels>
  email?: string
  defaultEmail?: string
  onEmailChange?: (email: string) => void
  // The email is sent.
  sent?: boolean
  defaultSent?: boolean
  onSentChange?: (sent: boolean) => void
  // Other ways in (single sign-on buttons…), after an "or".
  providers?: ReactNode
  onSubmit?: (request: { email: string }) => void
  onVerify?: (attempt: { email: string; code: string }) => void
  onResend?: (request: { email: string }) => void
}

export function MagicLinkBox({
  title = 'Sign in with a link',
  subtitle,
  icon,
  level = 1,
  loading,
  error,
  notice,
  errors,
  otp = false,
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
  onVerify,
  onResend,
  ...props
}: MagicLinkBoxProps) {
  const [email, setEmail] = useControllable(emailProp, defaultEmail, onEmailChange)
  const [sent, setSent] = useControllable(sentProp, defaultSent, onSentChange)
  const [code, setCode] = useState('')
  const text = { ...magicLinkLabels, ...labels }
  const length = otp === true ? 6 : otp || 0
  // Stable while the length and the message don't change: the code isn't
  // revalidated on every render.
  const codeInvalid = labels?.codeInvalid ?? magicLinkLabels.codeInvalid
  const schema = useMemo(() => codeSchema(length, format(codeInvalid, { length })), [length, codeInvalid])
  const countdown = useCountdown(resendDelay, sent)

  // A new step: the code is cleared, the countdown restarts, the focus
  // follows (the code, the title or the email).
  const root = useRef<HTMLElement>(null)
  const [step, setStep] = useState(sent)
  if (step !== sent) {
    setStep(sent)
    setCode('')
    if (sent) countdown.start()
    else countdown.stop()
  }
  useStepFocus(sent, root, (now) => (now ? (length ? '.auth-box_code input' : '.auth-box_title') : 'input'))

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (loading) return
    onSubmit?.({ email })
  }

  const verify = (event: FormEvent) => {
    event.preventDefault()
    if (loading) return
    onVerify?.({ email, code })
  }

  const resend = () => {
    if (loading || countdown.remaining > 0) return
    onResend?.({ email })
    setCode('')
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
        {length > 0 && (
          <form className="form auth-box_form" aria-busy={loading || undefined} onSubmit={verify}>
            <Field label={text.code} hint={format(text.codeHint, { length })} error={errors?.code}>
              <StringInput
                value={code}
                onChange={setCode}
                className="auth-box_code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={length}
                schema={schema}
                required
                readOnly={loading}
              />
            </Field>
            <Button
              className="auth-box_submit"
              type="submit"
              main
              plain
              aria-disabled={loading || undefined}
              aria-busy={loading || undefined}
              iconLeft={loading && <Icon name="spinner" />}
            >
              {loading ? text.verifying : text.verify}
            </Button>
          </form>
        )}
        <div className="auth-box_actions">
          <Button
            soft
            main
            aria-disabled={loading || countdown.remaining > 0 || undefined}
            aria-busy={(loading && !length) || undefined}
            iconLeft={loading && !length && <Icon name="spinner" />}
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
        <Field label={text.email} error={errors?.email}>
          <StringInput
            value={email}
            onChange={setEmail}
            type="email"
            autoComplete="email"
            required
            readOnly={loading}
          />
        </Field>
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
