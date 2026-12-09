<script lang="ts">
export const meta = {
  title: 'Sending, refused, verifying',
  description:
    'loading on the first step (sending the link) and on the code (verifying it); an email the server refuses is the email field’s error.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, MagicLinkBox } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <MagicLinkBox :level="4" email="ada@odium.dev" loading />
    </GridItem>
    <GridItem>
      <MagicLinkBox :level="4" email="ada@example.com" :errors="{ email: 'This domain doesn’t accept our emails.' }" />
    </GridItem>
    <GridItem>
      <MagicLinkBox :level="4" sent email="ada@odium.dev" otp loading notice="We sent you a new link." />
    </GridItem>
  </Grid>
</template>
