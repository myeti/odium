<script setup lang="ts">
// The frame of an authentication step — sign in, sign up, a magic link, a
// new password: the brand, a title (the page's heading) and a subtitle,
// centered; the content is yours (a native form, Fields, Buttons, a
// Divider, an Announcement…).
import { useId } from 'vue'

defineOptions({ name: 'OdAuthBox' })

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    // Heading level of the title: 1 on a dedicated page.
    level?: 1 | 2 | 3 | 4 | 5 | 6
  }>(),
  { level: 1 },
)

const titleId = useId()
</script>

<template>
  <section class="auth-box" :aria-labelledby="titleId">
    <div v-if="$slots.brand" class="auth-box_brand">
      <slot name="brand" />
    </div>
    <header class="auth-box_header">
      <!-- Focusable: move the focus here when the step changes, so it's announced. -->
      <component :is="`h${level}`" :id="titleId" class="auth-box_title" tabindex="-1">{{ title }}</component>
      <p v-if="subtitle || $slots.subtitle" class="auth-box_subtitle">
        <slot name="subtitle">{{ subtitle }}</slot>
      </p>
    </header>
    <div v-if="$slots.default" class="auth-box_body">
      <slot />
    </div>
  </section>
</template>
