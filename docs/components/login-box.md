# LoginBox

Sign in with an email and a password, in an [AuthBox](./auth-box.md). The box
validates the fields (the browser's constraints, its messages) and emits
`submit`; the app checks the credentials and drives every state through its
props. It holds no request logic: use any backend, any client.

## Usage

```vue
<script setup lang="ts">
const loading = ref(false)
const error = ref<string>()

async function signIn({ email, password, remember }) {
  loading.value = true
  error.value = undefined
  const ok = await api.signIn(email, password, remember)
  loading.value = false
  if (ok) router.push('/')
  else error.value = 'Wrong email or password.'
}
</script>

<template>
  <Page layout="auth">
    <LoginBox :loading="loading" :error="error" remember forgot-to="/reset" @submit="signIn">
      <template #brand><Brand title="Acme" :logo="logo" /></template>
      <template #providers><Button soft :icon-left="KeyRound">Continue with single sign-on</Button></template>
      <template #footer>No account yet? <RouterLink to="/sign-up">Create one</RouterLink></template>
    </LoginBox>
  </Page>
</template>
```

```tsx
<LoginBox
  loading={loading}
  error={error}
  remember
  forgotTo="/reset"
  linkAs={RouterLink}
  brand={<Brand title="Acme" logo={logo} />}
  providers={
    <Button soft iconLeft={<KeyRound />}>
      Continue with single sign-on
    </Button>
  }
  footer={
    <>
      No account yet? <RouterLink to="/sign-up">Create one</RouterLink>
    </>
  }
  onSubmit={signIn}
/>
```

The markup is an [AuthBox](./auth-box.md#usage): a `.form.auth-box_form`
with an email and a password [Field](./field.md), the
`.auth-box_options` row, and the `.auth-box_submit` button.

## States

| State             | How                                 | Shows                                                                     |
| ----------------- | ----------------------------------- | ------------------------------------------------------------------------- |
| Empty, malformed  | The browser's validation, on submit | The field's message, the focus on the first invalid field; no `submit`    |
| Signing in        | `loading`                           | Read-only fields, a spinning button ignoring clicks — the focus stays     |
| Wrong credentials | `error`                             | An alert; the fields lose their "valid" look                              |
| Locked, expired…  | `error`                             | The same alert, your words (offer a way out in `providers` or the footer) |
| A field refused   | `errors.email`, `errors.password`   | The message under the field                                               |
| A message first   | `notice`                            | A status: "Your email is confirmed", "Your session expired"               |

Say "wrong email or password" rather than which one: it would tell who has
an account.

## Props

| Vue prop            | React prop                                 | Type                                   | Description                                                  |
| ------------------- | ------------------------------------------ | -------------------------------------- | ------------------------------------------------------------ |
| `title`             | `title`                                    | `string`                               | Default "Sign in"                                            |
| `subtitle`          | `subtitle`                                 | `string`                               |                                                              |
| `icon`, `level`     | `icon`, `level`                            |                                        | As [AuthBox](./auth-box.md#props)                            |
| `loading`           | `loading`                                  | `boolean`                              | Waiting for the app                                          |
| `error`             | `error`                                    | `string`                               |                                                              |
| `notice`            | `notice`                                   | `string`                               |                                                              |
| `errors`            | `errors`                                   | `{ email?, password? }`                | Messages under the fields                                    |
| `remember`          | `remember`                                 | `boolean`                              | A "Remember me" checkbox                                     |
| `forgotTo`          | `forgotTo` (+ `linkAs`)                    | Vue `string \| object`, React `string` | Route of "Forgot password?" (a RouterLink in Vue if present) |
| `v-model:email`     | `email` / `defaultEmail` / `onEmailChange` | `string`                               | Prefill it, or keep it across steps                          |
| `labels`            | `labels`                                   | `Partial<LoginLabels>`                 | Every text (below)                                           |
| `#brand`, `#footer` | `brand`, `footer`                          | slot / `ReactNode`                     |                                                              |
| `#providers`        | `providers`                                | slot / `ReactNode`                     | Other ways in, after an "or"                                 |

| Vue event | React prop | Payload                                                  |
| --------- | ---------- | -------------------------------------------------------- |
| `submit`  | `onSubmit` | `{ email: string; password: string; remember: boolean }` |

`labels` keys and defaults: `email` "Email", `password` "Password", `reveal`
"Show password", `remember` "Remember me", `forgot` "Forgot password?",
`submit` "Sign in", `submitting` "Signing in…", `or` "or".

## Accessibility

The fields are labelled, required and autocompleted for password managers
(`username`, `current-password`). Errors are announced: the alert at once,
field messages politely. While loading the button is `aria-busy` and
`aria-disabled` — it keeps the focus a disabled button would lose.
