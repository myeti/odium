<script setup lang="ts">
// The frame of an authentication step: the brand, a title (the page's
// heading), a message, the form and a footer. LoginBox, RegisterBox and
// MagicLinkBox are built on it; use it for other steps (a new password, a
// second factor…).
import { useId, type Component } from 'vue'
import Announcement from '../announcement/Announcement.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdAuthBox' })

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    // Image URL or component, in a soft circle above the title.
    icon?: string | Component
    // Heading level of the title: 1 on a dedicated page.
    level?: 1 | 2 | 3 | 4 | 5 | 6
    // What went wrong (an alert), or a message to read first (a status).
    error?: string
    notice?: string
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
      <span v-if="icon || $slots.icon" class="auth-box_icon">
        <slot name="icon"><Media v-if="icon" :src="icon" /></slot>
      </span>
      <!-- Focusable: a box moves the focus here when its step changes. -->
      <component :is="`h${level}`" :id="titleId" class="auth-box_title" tabindex="-1">{{ title }}</component>
      <p v-if="subtitle || $slots.subtitle" class="auth-box_subtitle">
        <slot name="subtitle">{{ subtitle }}</slot>
      </p>
    </header>
    <Announcement v-if="error" class="auth-box_message" danger soft urgent>{{ error }}</Announcement>
    <Announcement v-else-if="notice" class="auth-box_message" main soft>{{ notice }}</Announcement>
    <div class="auth-box_body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="auth-box_footer">
      <slot name="footer" />
    </footer>
  </section>
</template>
