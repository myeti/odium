<script setup lang="ts">
import { computed, provide, useId } from 'vue'
import { disclosureGroupKey } from './context'

defineOptions({ name: 'OdDisclosureGroup' })

const props = defineProps<{
  // One open item at a time (an accordion): names the items' <details>.
  exclusive?: boolean
  // Explicit shared name (implies `exclusive`).
  name?: string
}>()

const id = useId()
provide(
  disclosureGroupKey,
  computed(() => props.name ?? (props.exclusive ? id : undefined)),
)
</script>

<template>
  <div class="disclosure-group">
    <slot />
  </div>
</template>
