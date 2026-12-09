<script setup lang="ts">
// A spinner: inline (in text or a Button), over its positioned parent
// (`block`), or over the page (`page`). A status named by the label.
defineOptions({ name: 'OdLoader' })

withDefaults(
  defineProps<{
    // Visible text next to (or under) the spinner; also its accessible name.
    label?: string
    // Accessible name without a visible label.
    loadingLabel?: string
    size?: 'small' | 'medium' | 'large'
    block?: boolean
    page?: boolean
  }>(),
  { loadingLabel: 'Loading…', size: 'medium' },
)
</script>

<template>
  <span
    class="loader"
    :class="{ small: size === 'small', large: size === 'large', block, page }"
    role="status"
    :aria-label="label || loadingLabel"
  >
    <span class="loader_spinner" aria-hidden="true" />
    <span v-if="label" class="loader_label">{{ label }}</span>
  </span>
</template>
