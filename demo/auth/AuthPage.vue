<script setup lang="ts">
// The frame of the demo's sign-in pages: before the app, no menu — the box
// in the middle of the screen, the version at the bottom.
import { Page } from '@odium-ui/vue'
import { version } from '../../packages/vue/package.json'
</script>

<template>
  <Page layout="auth">
    <slot />
    <template #footer>Odium UI v{{ version }} · Made by Magalon</template>
  </Page>
</template>
