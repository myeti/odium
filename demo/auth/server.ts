// A simulated authentication server: latency, one demo account, and every
// answer a real one gives — wrong credentials, a locked account, an email
// already taken, wrong and expired codes, too many attempts.
export const demoAccount = { email: 'demo@odium.dev', password: 'odium-demo', name: 'Magalon' }
// The one-time code in every "email"; `000000` is an expired one.
export const demoCode = '123456'

const accounts = new Map([[demoAccount.email, demoAccount]])
const maxAttempts = 5
let loginAttempts = 0
let codeAttempts = 0

const wait = (ms = 900) => new Promise((resolve) => setTimeout(resolve, ms))
const normalize = (email: string) => email.trim().toLowerCase()

export type Failure = { error?: string; errors?: Record<string, string> }

export async function signIn(email: string, password: string): Promise<Failure | null> {
  await wait()
  if (loginAttempts >= maxAttempts) {
    return { error: 'Too many failed attempts: your account is locked for 15 minutes. Sign in with a link instead.' }
  }
  const account = accounts.get(normalize(email))
  if (account?.password === password) {
    loginAttempts = 0
    return null
  }
  loginAttempts += 1
  const left = maxAttempts - loginAttempts
  // The same message for an unknown email and a wrong password: it doesn't
  // tell which accounts exist.
  return {
    error:
      left > 0
        ? `Wrong email or password. ${left} attempt${left > 1 ? 's' : ''} left before your account is locked.`
        : 'Too many failed attempts: your account is locked for 15 minutes. Sign in with a link instead.',
  }
}

export async function register(email: string, name: string, password: string): Promise<Failure | null> {
  await wait()
  if (accounts.has(normalize(email))) return { errors: { email: 'An account already exists with this email.' } }
  if (password.toLowerCase().includes('password'))
    return { errors: { password: 'This password is too easy to guess.' } }
  accounts.set(normalize(email), { email: normalize(email), name, password })
  return null
}

export async function sendLink(email: string): Promise<Failure | null> {
  await wait(700)
  if (normalize(email).endsWith('@example.com')) return { errors: { email: 'This domain doesn’t accept our emails.' } }
  codeAttempts = 0
  return null
}

export async function verifyCode(code: string): Promise<Failure | null> {
  await wait(700)
  if (codeAttempts >= maxAttempts) return { error: 'Too many wrong codes. Send a new link to try again.' }
  if (code === demoCode) return null
  codeAttempts += 1
  if (code === '000000') return { errors: { code: 'This code has expired. Send a new link to get a new one.' } }
  return { errors: { code: 'This code is incorrect. Check the latest email we sent you.' } }
}

export async function resend(): Promise<void> {
  await wait(500)
  codeAttempts = 0
}
