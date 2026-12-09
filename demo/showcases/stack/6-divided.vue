<script lang="ts">
export const meta = {
  title: 'Divided',
  description:
    '.divided draws a rule between the items of a column, the gap above and below it: settings sections, the parts of a side panel.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { SwitchInput } from '@odium-ui/vue'

const email = ref(true)
const digest = ref(false)
</script>

<template>
  <div class="stack divided">
    <div class="stack small">
      <p class="text strong">Notifications</p>
      <p class="text muted small">How you hear about activity on your reports.</p>
    </div>
    <SwitchInput v-model="email" label="Email me on every comment" />
    <SwitchInput v-model="digest" label="Weekly digest" />
  </div>
</template>
