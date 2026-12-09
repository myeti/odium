<script setup lang="ts">
// Renders an image URL as <img alt="">, or a component (e.g. an icon).
// Always decorative: the accessible name comes from the surrounding text.
import type { Component } from 'vue'

defineProps<{ src: string | Component }>()
</script>

<template>
  <img v-if="typeof src === 'string'" :src="src" alt="" />
  <component :is="src" v-else aria-hidden="true" focusable="false" />
</template>
