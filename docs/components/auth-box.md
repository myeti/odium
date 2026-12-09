# AuthBox

The frame of an authentication step: the brand, an icon, a title and a
subtitle, a message, the form, another way in after an "or", a footer.
[LoginBox](./login-box.md), [RegisterBox](./register-box.md) and
[MagicLinkBox](./magic-link-box.md) are built on it; use it for the other
steps — a new password, a second factor, an expired link. Centered in its
container, at most 26rem wide: in the middle of the screen on an
[`auth` Page](./page.md#layouts).

## Usage

```vue
<Page layout="auth">
  <AuthBox title="Choose a new password" subtitle="For ada@odium.dev." :error="error">
    <template #brand><Brand title="Acme" :logo="logo" /></template>
    <form class="form" @submit.prevent="save">
      <Field label="New password"><SecretInput v-model="password" autocomplete="new-password" required /></Field>
      <Button type="submit" main plain>Change my password</Button>
    </form>
    <template #footer><RouterLink to="/sign-in">Back to sign in</RouterLink></template>
  </AuthBox>
</Page>
```

```tsx
<AuthBox
  title="Choose a new password"
  subtitle="For ada@odium.dev."
  error={error}
  brand={<Brand title="Acme" logo={logo} />}
  footer={<Link to="/sign-in">Back to sign in</Link>}
>
  <form className="form" onSubmit={save}>
    …
  </form>
</AuthBox>
```

```html
<section class="auth-box" aria-labelledby="t">
  <div class="auth-box_brand">…</div>
  <header class="auth-box_header">
    <span class="auth-box_icon"><svg aria-hidden="true">…</svg></span>
    <h1 id="t" class="auth-box_title" tabindex="-1">Choose a new password</h1>
    <p class="auth-box_subtitle">For ada@odium.dev.</p>
  </header>
  <div class="announcement danger soft auth-box_message" role="alert">…</div>
  <div class="auth-box_body">
    <form class="form auth-box_form">…</form>
    <p class="auth-box_divider">or</p>
    <div class="auth-box_providers">…</div>
  </div>
  <footer class="auth-box_footer">…</footer>
</section>
```

## Elements

| Class                 | Description                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `.auth-box`           | Block: a surface lit by the accent along its top edge, at most `--od-auth-box-width` wide, centered |
| `.auth-box_brand`     | The app's [Brand](./brand.md), centered                                                             |
| `.auth-box_header`    | Icon, title and subtitle, centered                                                                  |
| `.auth-box_icon`      | Icon in a soft circle (the boxes' "Check your inbox" step)                                          |
| `.auth-box_title`     | The heading (`h1` by default), focusable by script: the boxes focus it when their step changes      |
| `.auth-box_subtitle`  | Muted text under the title                                                                          |
| `.auth-box_message`   | An [Announcement](./announcement.md): the error (an alert) or the notice (a status)                 |
| `.auth-box_body`      | The content: a column                                                                               |
| `.auth-box_form`      | A [`.form`](./form.md), tighter                                                                     |
| `.auth-box_options`   | A row under the fields: "Remember me" and "Forgot password?"                                        |
| `.auth-box_link`      | A link of the box (links in the footer, the text and a checkbox label look the same)                |
| `.auth-box_submit`    | The form's button, full width                                                                       |
| `.auth-box_text`      | A paragraph, centered; `<strong>` for a value (the email)                                           |
| `.auth-box_code`      | On an input box: a one-time code — large monospaced digits, spaced out, centered                    |
| `.auth-box_actions`   | Buttons stacked full width (resend, use another email)                                              |
| `.auth-box_divider`   | "or" between two rules                                                                              |
| `.auth-box_providers` | Other ways in, full-width buttons (single sign-on…)                                                 |
| `.auth-box_footer`    | Under a rule, centered, small: the way to the other step ("No account yet? Create one")             |

A busy button (`aria-busy="true"`) spins its icon; with `aria-disabled="true"`
it ignores clicks but keeps the focus, unlike a disabled button. After a
failure (an error message), the fields lose their "valid" border.

## Props

| Vue prop   | React prop | Type                                         | Description                                 |
| ---------- | ---------- | -------------------------------------------- | ------------------------------------------- |
| `title`    | `title`    | `string`                                     | Required                                    |
| `subtitle` | `subtitle` | Vue `string`, React `ReactNode`              | Or the `#subtitle` slot                     |
| `icon`     | `icon`     | Vue `string \| Component`, React `ReactNode` | Or the `#icon` slot                         |
| `level`    | `level`    | `1`–`6`                                      | The title's heading level; default `1`      |
| `error`    | `error`    | `string`                                     | What went wrong: a danger alert             |
| `notice`   | `notice`   | `string`                                     | A message to read first (shown if no error) |
| `#brand`   | `brand`    | slot / `ReactNode`                           |                                             |
| `#footer`  | `footer`   | slot / `ReactNode`                           |                                             |
| default    | `children` | slot / `ReactNode`                           | The content                                 |

## Accessibility

The box is a region named by its title. Keep the title an `h1` on a
dedicated page (one per page); lower it with `level` when the box sits under
other headings. The error is an alert (announced at once), the notice a
polite status. Links and buttons keep the focus ring.

## Custom properties

| Variable                | Default                                         |
| ----------------------- | ----------------------------------------------- |
| `--od-auth-box-width`   | `26rem`                                         |
| `--od-auth-box-padding` | `var(--od-space-xl)` (`--od-space-l` on phones) |
