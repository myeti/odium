<script lang="ts">
export const meta = {
  title: 'Password',
  description:
    'A password input with a button to reveal what was typed. Set autocomplete to current-password or new-password so password managers fill or generate it.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, SecretInput } from '@odium-ui/vue'
import { Lock } from '@lucide/vue'

const current = ref('')
const next = ref('')
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Current password">
        <SecretInput v-model="current" name="current-password" autocomplete="current-password" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="New password" hint="With an icon">
        <SecretInput v-model="next" name="new-password" autocomplete="new-password" :icon="Lock" />
      </Field>
    </GridItem>
  </Grid>
</template>
