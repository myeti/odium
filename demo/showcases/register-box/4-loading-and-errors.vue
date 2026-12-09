<script lang="ts">
export const meta = {
  title: 'Creating the account, or failing to',
  description:
    'loading while the app waits: read-only fields, a spinning button. A failure that isn’t a field’s (sign-ups closed, the server unreachable) is an error.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, RegisterBox } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <RegisterBox :level="4" email="ada@odium.dev" loading />
    </GridItem>
    <GridItem>
      <RegisterBox
        :level="4"
        email="ada@odium.dev"
        error="We couldn’t create your account: the server didn’t answer. Try again in a moment."
      />
    </GridItem>
  </Grid>
</template>
