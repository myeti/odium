<script setup lang="ts">
// Renders a RouterLink when vue-router is installed and `to` is set, a plain
// <a> when only `to` is set, and the `fallback` element otherwise.
// RouterLink gets `active` as its active class, matching Odium's modifier.
import { getCurrentInstance } from 'vue'

withDefaults(defineProps<{ to?: string | object; fallback?: string }>(), { fallback: 'div' })

const RouterLink = getCurrentInstance()?.appContext.components.RouterLink
</script>

<template>
  <component :is="RouterLink" v-if="to && RouterLink" :to="to" active-class="active">
    <slot />
  </component>
  <a v-else-if="to" :href="typeof to === 'string' ? to : undefined">
    <slot />
  </a>
  <component :is="fallback" v-else :type="fallback === 'button' ? 'button' : undefined">
    <slot />
  </component>
</template>
