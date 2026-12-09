<script setup lang="ts">
// With `to`, the title is a link stretched over the whole card; the footer
// actions stay clickable above it.
import Link from '../_internal/Link.vue'

defineOptions({ name: 'OdMediaCard' })

withDefaults(
  defineProps<{
    title: string
    text?: string
    // Image URL.
    image?: string
    // Decorative by default.
    imageAlt?: string
    to?: string | object
  }>(),
  { imageAlt: '' },
)
</script>

<template>
  <article class="media-card">
    <div v-if="image || $slots.media" class="media-card_media">
      <slot name="media"><img :src="image" :alt="imageAlt" /></slot>
    </div>
    <div class="media-card_body">
      <h3 class="media-card_title">
        <Link v-if="to" :to="to" class="media-card_link">{{ title }}</Link>
        <template v-else>{{ title }}</template>
      </h3>
      <p v-if="text" class="media-card_text">{{ text }}</p>
      <slot />
    </div>
    <footer v-if="$slots.footer" class="media-card_footer">
      <slot name="footer" />
    </footer>
  </article>
</template>
