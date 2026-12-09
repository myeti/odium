# RegisterBox

Create an account with an email — plus a name, a password and a consent
when asked — then "Check your inbox", in an [AuthBox](./auth-box.md). The box
validates the fields and emits `submit`; the app creates the account and
drives the states, then sets `sent` once the confirmation email is on its
way. From there the user can send it again (after a delay) or go back to
change the address.

## Usage

```vue
<RegisterBox
  v-model:sent="sent"
  name
  password
  :loading="loading"
  :errors="errors"
  :notice="notice"
  @submit="register"
  @resend="resend"
>
  <template #terms>I agree to the <a href="/terms">terms</a>.</template>
  <template #footer>Already have an account? <RouterLink to="/sign-in">Sign in</RouterLink></template>
</RegisterBox>
```

```tsx
<RegisterBox
  sent={sent}
  onSentChange={setSent}
  name
  password
  loading={loading}
  errors={errors}
  terms={
    <>
      I agree to the <a href="/terms">terms</a>.
    </>
  }
  onSubmit={register}
  onResend={resend}
/>
```

## States

| State                      | How                                                                 | Shows                                                                    |
| -------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Empty, malformed           | The browser's validation (email, `minlength`, the required consent) | The field's message; no `submit`                                         |
| Creating the account       | `loading`                                                           | Read-only fields, a spinning button                                      |
| Email taken, weak password | `errors.email`, `errors.password`, `errors.name`                    | The message under the field                                              |
| Anything else              | `error`                                                             | An alert: sign-ups closed, the server unreachable                        |
| Check your inbox           | `sent`                                                              | Where the email went (the address in bold); the focus moves to the title |
| Resending                  | Resend clicked: `resend` emitted                                    | A countdown, "Resend in 30s" (`resend-delay`); `notice` to confirm       |
| Another email              | "Use another email"                                                 | `sent` back to false, the form with the email kept, the focus on it      |

## Props

| Vue prop                          | React prop                                 | Type                           | Description                                          |
| --------------------------------- | ------------------------------------------ | ------------------------------ | ---------------------------------------------------- |
| `title`, `subtitle`               | `title`, `subtitle`                        | `string`                       | Default title "Create your account"                  |
| `icon`, `level`                   | `icon`, `level`                            |                                | As [AuthBox](./auth-box.md#props)                    |
| `loading`, `error`, `notice`      | same                                       |                                | As [LoginBox](./login-box.md#props)                  |
| `errors`                          | `errors`                                   | `{ name?, email?, password? }` |                                                      |
| `name`                            | `name`                                     | `boolean`                      | Ask for a name (`autocomplete="name"`)               |
| `password`                        | `password`                                 | `boolean`                      | Ask for a password (`new-password`)                  |
| `passwordMinLength`               | `passwordMinLength`                        | `number`                       | Default `8`: in the hint and checked                 |
| `#terms`                          | `terms`                                    | slot / `ReactNode`             | A required consent checkbox: its label               |
| `resendDelay`                     | `resendDelay`                              | `number`                       | Seconds before resending; default `30`, `0` for none |
| `v-model:sent`                    | `sent` / `defaultSent` / `onSentChange`    | `boolean`                      | The confirmation email is sent                       |
| `v-model:email`                   | `email` / `defaultEmail` / `onEmailChange` | `string`                       |                                                      |
| `labels`                          | `labels`                                   | `Partial<RegisterLabels>`      | Every text (below)                                   |
| `#brand`, `#footer`, `#providers` | `brand`, `footer`, `providers`             | slot / `ReactNode`             | The footer shows on both steps                       |

| Vue event | React prop | Payload                                               |
| --------- | ---------- | ----------------------------------------------------- |
| `submit`  | `onSubmit` | `{ email: string; name?: string; password?: string }` |
| `resend`  | `onResend` | `{ email: string }`                                   |

`labels` keys and defaults: `name` "Full name", `email` "Email", `password`
"Password", `passwordHint` "At least {min} characters", `reveal`, `submit`
"Create account", `submitting` "Creating your account…", `or`, `sentTitle`
"Check your inbox", `sentText` "We sent a confirmation link to {email}. Open
it to activate your account.", `resend` "Resend the email", `resendIn`
"Resend in {seconds}s", `back` "Use another email". `{email}`, `{min}` and
`{seconds}` are replaced, wherever your language puts them.

## Accessibility

When the step changes, the focus moves to its title (or back to the form's
first field), so screen readers announce it. The countdown isn't a live
region: it would speak every second.
