<script setup lang="ts">
// Renders a RouterLink when vue-router is installed and `to` is an internal
// route, a plain <a> for external URLs or without vue-router, and `fallback`
// otherwise. RouterLink gets `active` as its active class.
import { computed, getCurrentInstance } from 'vue'

const props = withDefaults(defineProps<{ to?: string | object; fallback?: string }>(), { fallback: 'div' })

const RouterLink = getCurrentInstance()?.appContext.components.RouterLink
const isExternal = computed(() => typeof props.to === 'string' && /^([a-z][a-z\d+.-]*:|\/\/)/i.test(props.to))
</script>

<template>
  <component :is="RouterLink" v-if="to && RouterLink && !isExternal" :to="to" active-class="active">
    <slot />
  </component>
  <a v-else-if="to" :href="typeof to === 'string' ? to : undefined">
    <slot />
  </a>
  <component :is="fallback" v-else :type="fallback === 'button' ? 'button' : undefined">
    <slot />
  </component>
</template>
