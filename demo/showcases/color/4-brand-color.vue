<script lang="ts">
export const meta = {
  title: 'Brand color',
  description:
    'One color sets the accent of every theme. Each theme derives its primary from it at a fixed lightness, with a capped chroma: the hue is yours, the contrast stays AA whatever the brand color. Pick one: the whole demo follows.',
}
</script>

<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import { Plus } from '@lucide/vue'
import { Badge, Button, ColorInput, Field, ProgressBar, Tag } from '@odium-ui/vue'

const root = document.documentElement
// The stylesheet's brand color ($brand), until one is set at runtime.
const brand = ref(getComputedStyle(root).getPropertyValue('--od-color-brand').trim())
// Even a very light or a very dark brand color gives a readable primary.
const swatches = [
  { value: '#3d51d7', label: 'Indigo' },
  { value: '#0f9d6e', label: 'Green' },
  { value: '#d95926', label: 'Orange' },
  { value: '#d55181', label: 'Pink' },
  { value: '#ffe14d', label: 'Light yellow' },
  { value: '#14213d', label: 'Navy' },
]

// At runtime: --od-color-brand on :root.
watch(brand, (value) => root.style.setProperty('--od-color-brand', value))
// Back to the stylesheet's brand color when leaving the page.
onUnmounted(() => root.style.removeProperty('--od-color-brand'))
</script>

<template>
  <Field label="Brand color">
    <ColorInput v-model="brand" :swatches="swatches" />
  </Field>
  <div class="stack row">
    <span class="stack row small nowrap">
      <span class="avatar square" :style="{ '--od-avatar-bg': 'var(--od-color-brand)' }" aria-hidden="true" />
      <code>brand</code>
    </span>
    <span class="stack row small nowrap">
      <span class="avatar square" :style="{ '--od-avatar-bg': 'var(--od-color-primary)' }" aria-hidden="true" />
      <code>primary</code>
    </span>
    <span class="stack row small nowrap">
      <span class="avatar square" :style="{ '--od-avatar-bg': 'var(--od-color-primary-soft)' }" aria-hidden="true" />
      <code>primary-soft</code>
    </span>
  </div>
  <div class="stack row">
    <Button main plain :icon-left="Plus">New report</Button>
    <Button main soft>Main soft</Button>
    <Badge main label="Trial" />
    <Tag main soft>v2.4</Tag>
  </div>
  <ProgressBar :value="64" label="Storage" show-value main />
  <!-- demo -->
  <p class="text muted small">
    In OKLCH, the primary's lightness is 0.76 in the dark theme and 0.5 in the light one. At build time:
    <code>$brand</code> in <code>@use '@odium-ui/sass' with (…)</code>; at runtime: <code>--od-color-brand</code> on
    <code>:root</code>, as here.
  </p>
  <!-- /demo -->
</template>
