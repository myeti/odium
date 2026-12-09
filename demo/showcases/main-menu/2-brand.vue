<script lang="ts">
export const meta = {
  title: 'Brand',
  description:
    "The menu's header: a logo, a title and a subtitle. The logo is an image URL, a component or the logo slot; it's decorative, the title names the brand. Retracted, only the logo remains.",
}
</script>

<script setup lang="ts">
import { Brand } from '@odium-ui/vue'
import Logo from '../../Logo.vue'
</script>

<template>
  <div class="stack row large">
    <Brand title="Acme" subtitle="Admin">
      <template #logo><Logo /></template>
    </Brand>
    <Brand title="Acme" :logo="Logo" />
  </div>
</template>
