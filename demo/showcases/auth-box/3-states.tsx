import { Announcement, AuthBox, Button, Field, Grid, GridItem, SecretInput, StringInput } from '@odium-ui/react'

export default function States() {
  return (
    <Grid cols={2}>
      <GridItem>
        <AuthBox level={4} title="Sign in">
          <Announcement danger soft urgent>
            Too many failed attempts: your account is locked for 15 minutes.
          </Announcement>
          <form className="form" onSubmit={(event) => event.preventDefault()}>
            <Field label="Email">
              <StringInput defaultValue="ada@odium.dev" type="email" autoComplete="username" required />
            </Field>
            <Field label="Password">
              <SecretInput autoComplete="current-password" required />
            </Field>
            <Button type="submit" main plain>
              Sign in
            </Button>
          </form>
        </AuthBox>
      </GridItem>
      <GridItem>
        <AuthBox level={4} title="Sign in">
          <Announcement main soft>
            Your email is confirmed. Sign in to get started.
          </Announcement>
          <form className="form" onSubmit={(event) => event.preventDefault()}>
            <Field label="Email" error="Acme accounts sign in with single sign-on.">
              <StringInput defaultValue="ada@acme.corp" type="email" autoComplete="username" required />
            </Field>
            <Button type="submit" main plain>
              Continue
            </Button>
          </form>
        </AuthBox>
      </GridItem>
    </Grid>
  )
}
