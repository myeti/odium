<script lang="ts">
export const meta = {
  title: 'Wrong, expired, too many',
  description:
    'A wrong or expired code is the code field’s error (errors.code); too many attempts ends the step: an error, and a new link to send. A new email sent is a notice.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, MagicLinkBox } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <MagicLinkBox
        :level="4"
        sent
        email="ada@odium.dev"
        otp
        :resend-delay="0"
        :errors="{ code: 'This code has expired. Send a new link to get a new one.' }"
      />
    </GridItem>
    <GridItem>
      <MagicLinkBox
        :level="4"
        sent
        email="ada@odium.dev"
        otp
        :resend-delay="0"
        error="Too many wrong codes. Send a new link to try again."
      />
    </GridItem>
  </Grid>
</template>
