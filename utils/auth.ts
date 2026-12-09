// Authentication boxes (LoginBox, RegisterBox, MagicLinkBox): their default
// texts, and the helpers both implementations render them with.
import type { Schema } from './schema'

// Every text of a box, overridable through its `labels` prop (any subset).
// `{email}`, `{seconds}`, `{min}` and `{length}` are replaced by their value.
export type LoginLabels = {
  email: string
  password: string
  reveal: string
  remember: string
  forgot: string
  submit: string
  submitting: string
  or: string
}

export type RegisterLabels = {
  name: string
  email: string
  password: string
  passwordHint: string
  reveal: string
  submit: string
  submitting: string
  or: string
  sentTitle: string
  sentText: string
  resend: string
  resendIn: string
  back: string
}

export type MagicLinkLabels = {
  email: string
  submit: string
  submitting: string
  or: string
  sentTitle: string
  sentText: string
  code: string
  codeHint: string
  codeInvalid: string
  verify: string
  verifying: string
  resend: string
  resendIn: string
  back: string
}

export const loginLabels: LoginLabels = {
  email: 'Email',
  password: 'Password',
  reveal: 'Show password',
  remember: 'Remember me',
  forgot: 'Forgot password?',
  submit: 'Sign in',
  submitting: 'Signing in…',
  or: 'or',
}

export const registerLabels: RegisterLabels = {
  name: 'Full name',
  email: 'Email',
  password: 'Password',
  passwordHint: 'At least {min} characters',
  reveal: 'Show password',
  submit: 'Create account',
  submitting: 'Creating your account…',
  or: 'or',
  sentTitle: 'Check your inbox',
  sentText: 'We sent a confirmation link to {email}. Open it to activate your account.',
  resend: 'Resend the email',
  resendIn: 'Resend in {seconds}s',
  back: 'Use another email',
}

export const magicLinkLabels: MagicLinkLabels = {
  email: 'Email',
  submit: 'Send me a sign-in link',
  submitting: 'Sending the link…',
  or: 'or',
  sentTitle: 'Check your inbox',
  sentText: 'We sent a sign-in link to {email}.',
  code: 'Or enter the code from the email',
  codeHint: '{length} digits',
  codeInvalid: 'Enter the {length}-digit code from the email.',
  verify: 'Verify',
  verifying: 'Verifying…',
  resend: 'Send a new link',
  resendIn: 'New link in {seconds}s',
  back: 'Use another email',
}

type Values = Record<string, string | number>

// `{name}` placeholders replaced by their value.
export function format(template: string, values: Values): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
}

// A text, split around its placeholders: values are rendered emphasized
// (the email in "We sent a link to {email}"), wherever the language puts
// them.
export type Segment = { text: string; value: boolean }

export function fill(template: string, values: Values): Segment[] {
  return template
    .split(/(\{\w+\})/)
    .filter(Boolean)
    .map((part) => {
      const key = part.match(/^\{(\w+)\}$/)?.[1]
      return key && key in values ? { text: String(values[key]), value: true } : { text: part, value: false }
    })
}

// A one-time code of `length` digits, as a Standard Schema: the Field shows
// `message` until the code is complete.
export function codeSchema(length: number, message: string): Schema {
  const pattern = new RegExp(`^\\d{${length}}$`)
  return {
    '~standard': {
      version: 1,
      vendor: 'odium',
      validate: (value) => (typeof value === 'string' && pattern.test(value) ? { value } : { issues: [{ message }] }),
    },
  }
}
