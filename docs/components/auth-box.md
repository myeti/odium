# AuthBox

The frame of an authentication step — sign in, sign up, a magic link, a new
password, an expired link: the brand, a title and a subtitle, centered. The
content is yours: a native form with [Fields](./field.md) and inputs,
[Buttons](./button.md), a [Divider](./divider.md), an
[Announcement](./announcement.md) for what the server says back. Centered in
its container, at most 26rem wide: in the middle of the screen on an
[`auth` Page](./page.md#layouts).

The styleguide's AuthBox page builds every usual step — sign in, magic link
with a one-time code, sign up, check your inbox, a new password — and the
demo's sign-in pages run them against a simulated server.

## Usage

```vue
<Page layout="auth">
  <AuthBox title="Sign in" subtitle="Welcome back.">
    <template #brand><Brand title="Acme" :logo="logo" /></template>
    <Announcement v-if="error" danger soft urgent>{{ error }}</Announcement>
    <form class="form" @submit.prevent="signIn">
      <Field label="Email"><StringInput v-model="email" type="email" autocomplete="username" required /></Field>
      <Field label="Password"><SecretInput v-model="password" autocomplete="current-password" required /></Field>
      <Button type="submit" main plain>Sign in</Button>
    </form>
    <p class="divider">or</p>
    <Button soft>Continue with single sign-on</Button>
    <p class="text muted small center">No account yet? <a href="/sign-up">Create one</a></p>
  </AuthBox>
</Page>
```

```tsx
<AuthBox title="Sign in" subtitle="Welcome back." brand={<Brand title="Acme" logo={logo} />}>
  <form className="form" onSubmit={signIn}>
    …
  </form>
  <p className="divider">or</p>
  <Button soft>Continue with single sign-on</Button>
</AuthBox>
```

```html
<section class="auth-box" aria-labelledby="t">
  <div class="auth-box_brand">…</div>
  <header class="auth-box_header">
    <h1 id="t" class="auth-box_title" tabindex="-1">Sign in</h1>
    <p class="auth-box_subtitle">Welcome back.</p>
  </header>
  <div class="auth-box_body">
    <form class="form">…</form>
  </div>
</section>
```

## Elements

| Class                | Description                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------- |
| `.auth-box`          | Block: a surface lit by the accent along its top edge, at most `--od-auth-box-width` wide, centered |
| `.auth-box_brand`    | The app's [Brand](./brand.md), centered                                                             |
| `.auth-box_header`   | Title and subtitle, centered                                                                        |
| `.auth-box_title`    | The heading (`h1` by default), focusable by script: move the focus there when the step changes      |
| `.auth-box_subtitle` | Muted text under the title                                                                          |
| `.auth-box_body`     | Your content: a column, its children full width; plain links in the accent                          |

## Props

| Vue prop   | React prop | Type                            | Description                            |
| ---------- | ---------- | ------------------------------- | -------------------------------------- |
| `title`    | `title`    | `string`                        | Required                               |
| `subtitle` | `subtitle` | Vue `string`, React `ReactNode` | Or the `#subtitle` slot                |
| `level`    | `level`    | `1`–`6`                         | The title's heading level; default `1` |
| `#brand`   | `brand`    | slot / `ReactNode`              |                                        |
| default    | `children` | slot / `ReactNode`              | The content                            |

## Accessibility

The box is a region named by its title. Keep the title an `h1` on a
dedicated page; lower it with `level` under other headings. When a step
changes in place (an email sent, "Check your inbox"), move the focus to the
new title — it's focusable — or to the new step's first field, so screen
readers announce it. Say what went wrong in an urgent Announcement (an
alert), and "wrong email or password" rather than which one.

## Custom properties

| Variable                | Default                                         |
| ----------------------- | ----------------------------------------------- |
| `--od-auth-box-width`   | `26rem`                                         |
| `--od-auth-box-padding` | `var(--od-space-xl)` (`--od-space-l` on phones) |
