// Sign in with an email and a password. The box validates the fields and
// calls `onSubmit`; the app checks the credentials and drives the result:
// `loading` while it waits, `error` when they're wrong (or the account is
// locked…), `errors` for a field, `notice` for a message to read first.
import { useState, type ElementType, type FormEvent, type ReactNode } from 'react'
import { loginLabels, type LoginLabels } from '../../utils'
import { AuthBox, type AuthBoxProps } from '../auth-box/AuthBox'
import { Button } from '../button/Button'
import { CheckboxInput } from '../checkbox-input/CheckboxInput'
import { Field } from '../field/Field'
import { SecretInput } from '../secret-input/SecretInput'
import { StringInput } from '../string-input/StringInput'
import { Icon } from '../_internal/Icon'
import { Link } from '../_internal/Link'
import { useControllable } from '../_internal/useControllable'

export type LoginCredentials = { email: string; password: string; remember: boolean }

export type LoginBoxProps = Omit<AuthBoxProps, 'title' | 'onSubmit' | 'children'> & {
  title?: string
  // Waiting for the app: the fields are read-only, the button spins.
  loading?: boolean
  // A message under a field (an unknown email…).
  errors?: { email?: string; password?: string }
  // A "Remember me" checkbox.
  remember?: boolean
  // Route of the "Forgot password?" link, rendered with `linkAs` (or an <a>).
  forgotTo?: string
  linkAs?: ElementType
  labels?: Partial<LoginLabels>
  email?: string
  defaultEmail?: string
  onEmailChange?: (email: string) => void
  // Other ways in (single sign-on buttons…), after an "or".
  providers?: ReactNode
  onSubmit?: (credentials: LoginCredentials) => void
}

export function LoginBox({
  title = 'Sign in',
  loading,
  errors,
  remember,
  forgotTo,
  linkAs,
  labels,
  email: emailProp,
  defaultEmail = '',
  onEmailChange,
  providers,
  onSubmit,
  ...props
}: LoginBoxProps) {
  const [email, setEmail] = useControllable(emailProp, defaultEmail, onEmailChange)
  const [password, setPassword] = useState('')
  const [remembered, setRemembered] = useState(false)
  const text = { ...loginLabels, ...labels }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (loading) return
    onSubmit?.({ email, password, remember: remembered })
  }

  return (
    <AuthBox title={title} {...props}>
      <form className="form auth-box_form" aria-busy={loading || undefined} onSubmit={submit}>
        <Field label={text.email} error={errors?.email}>
          <StringInput
            value={email}
            onChange={setEmail}
            type="email"
            autoComplete="username"
            required
            readOnly={loading}
          />
        </Field>
        <Field label={text.password} error={errors?.password}>
          <SecretInput
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
            required
            revealLabel={text.reveal}
            readOnly={loading}
          />
        </Field>
        {(remember || forgotTo) && (
          <div className="auth-box_options">
            {remember && (
              <CheckboxInput value={remembered} onChange={setRemembered} label={text.remember} disabled={loading} />
            )}
            {forgotTo && (
              <Link to={forgotTo} as={linkAs} className="auth-box_link">
                {text.forgot}
              </Link>
            )}
          </div>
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
