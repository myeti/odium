# MagicLinkBox

Sign in without a password, in an [AuthBox](./auth-box.md): the user gives an
email, the app sends a link (`submit`), then sets `sent`. With `otp`, the
email also carries a one-time code to type instead (`verify`) — on another
device, or when the link won't open. The steps after "sent" work as
[RegisterBox](./register-box.md#states)'s: resend after a delay, or change
the address.

## Usage

```vue
<MagicLinkBox
  v-model:sent="sent"
  otp
  :loading="loading"
  :error="error"
  :errors="errors"
  @submit="sendLink"
  @verify="checkCode"
  @resend="sendLink"
/>
```

```tsx
<MagicLinkBox
  sent={sent}
  onSentChange={setSent}
  otp
  loading={loading}
  errors={errors}
  onSubmit={sendLink}
  onVerify={checkCode}
  onResend={sendLink}
/>
```

## States

| State                  | How                                     | Shows                                                                |
| ---------------------- | --------------------------------------- | -------------------------------------------------------------------- |
| Empty, malformed email | The browser's validation                | The field's message                                                  |
| Sending the link       | `loading`                               | Read-only field, a spinning button                                   |
| Email refused          | `errors.email`, or `error`              | Under the field, or an alert                                         |
| Check your inbox       | `sent`                                  | Where the link went; the focus on the code (with `otp`) or the title |
| Incomplete code        | Client validation                       | "Enter the 6-digit code from the email."; no `verify`                |
| Verifying              | `loading`                               | A spinning Verify button                                             |
| Wrong, expired code    | `errors.code`                           | The message under the code                                           |
| Too many attempts      | `error`                                 | An alert: send a new link                                            |
| New link sent          | Resend clicked: `resend`; then `notice` | A countdown (`resend-delay`), the code cleared                       |

The code isn't submitted automatically when complete: the user confirms it
(a change of context on input would surprise).

## Props

| Vue prop                          | React prop                                 | Type                       | Description                                             |
| --------------------------------- | ------------------------------------------ | -------------------------- | ------------------------------------------------------- |
| `title`, `subtitle`               | `title`, `subtitle`                        | `string`                   | Default title "Sign in with a link"                     |
| `icon`, `level`                   | `icon`, `level`                            |                            | As [AuthBox](./auth-box.md#props)                       |
| `loading`, `error`, `notice`      | same                                       |                            | As [LoginBox](./login-box.md#props)                     |
| `errors`                          | `errors`                                   | `{ email?, code? }`        |                                                         |
| `otp`                             | `otp`                                      | `boolean \| number`        | A code in the email: `true` for 6 digits, or its length |
| `resendDelay`                     | `resendDelay`                              | `number`                   | Seconds before a new email; default `30`                |
| `v-model:sent`                    | `sent` / `defaultSent` / `onSentChange`    | `boolean`                  | The email is sent                                       |
| `v-model:email`                   | `email` / `defaultEmail` / `onEmailChange` | `string`                   |                                                         |
| `labels`                          | `labels`                                   | `Partial<MagicLinkLabels>` | Every text (below)                                      |
| `#brand`, `#footer`, `#providers` | `brand`, `footer`, `providers`             | slot / `ReactNode`         | Providers on the first step only                        |

| Vue event | React prop | Payload                           |
| --------- | ---------- | --------------------------------- |
| `submit`  | `onSubmit` | `{ email: string }`               |
| `verify`  | `onVerify` | `{ email: string; code: string }` |
| `resend`  | `onResend` | `{ email: string }`               |

`labels` keys and defaults: `email`, `submit` "Send me a sign-in link",
`submitting` "Sending the link…", `or`, `sentTitle` "Check your inbox",
`sentText` "We sent a sign-in link to {email}.", `code` "Or enter the code
from the email", `codeHint` "{length} digits", `codeInvalid` "Enter the
{length}-digit code from the email.", `verify` "Verify", `verifying`
"Verifying…", `resend` "Send a new link", `resendIn` "New link in
{seconds}s", `back` "Use another email".

## Accessibility

The code field is numeric (`inputmode`), filled from the email on phones
(`autocomplete="one-time-code"`), and a single input — pasting works, screen
readers read one field. The focus follows each step.
