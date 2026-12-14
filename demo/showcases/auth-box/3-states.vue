<script lang="ts">
export const meta = {
  title: 'What the app says back',
  description:
    'An Announcement for what went wrong — an alert, announced at once: say “wrong email or password”, not which one — or for a message to read first, as a status. A field’s own problem goes in its Field’s error.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Announcement, AuthBox, Button, Field, Grid, GridItem, SecretInput, StringInput } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <AuthBox :level="4" title="Sign in">
        <Announcement danger soft urgent>Too many failed attempts: your account is locked for 15 minutes.</Announcement>
        <form class="form" @submit.prevent>
          <Field label="Email">
            <StringInput model-value="ada@odium.dev" type="email" autocomplete="username" required />
          </Field>
          <Field label="Password">
            <SecretInput autocomplete="current-password" required />
          </Field>
          <Button type="submit" main plain>Sign in</Button>
        </form>
      </AuthBox>
    </GridItem>
    <GridItem>
      <AuthBox :level="4" title="Sign in">
        <Announcement main soft>Your email is confirmed. Sign in to get started.</Announcement>
        <form class="form" @submit.prevent>
          <Field label="Email" error="Acme accounts sign in with single sign-on.">
            <StringInput model-value="ada@acme.corp" type="email" autocomplete="username" required />
          </Field>
          <Button type="submit" main plain>Continue</Button>
        </form>
      </AuthBox>
    </GridItem>
  </Grid>
</template>
