<script lang="ts">
export const meta = {
  title: 'Small and unlabelled',
  description: 'small: a thinner bar, for cards and table rows. Without a visible label, name the bar with aria-label.',
}
</script>

<script setup lang="ts">
import { ProgressBar } from '@odium-ui/vue'
</script>

<template>
  <ProgressBar :value="40" small label="Profile completion" show-value />
  <ProgressBar :value="70" small aria-label="Onboarding progress" />
</template>
