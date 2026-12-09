<script setup lang="ts">
defineOptions({ name: 'OdPage' })

defineProps<{
  // `paper`: a centered reading column. `screen`: the page is the viewport,
  // its content fills it and scrolls inside (from tablet up). `auth`: the
  // content centered in the viewport (a LoginBox, before the app).
  layout?: 'default' | 'paper' | 'screen' | 'auth'
}>()
</script>

<template>
  <div class="page" :class="layout !== 'default' && layout">
    <div v-if="$slots.header" class="page_header">
      <slot name="header" />
    </div>
    <!-- With an aside, the body and the aside share a row. -->
    <div v-if="$slots.aside" class="page_content">
      <main class="page_body">
        <slot />
      </main>
      <aside class="page_aside">
        <slot name="aside" />
      </aside>
    </div>
    <main v-else class="page_body">
      <slot />
    </main>
    <footer v-if="$slots.footer" class="page_footer">
      <slot name="footer" />
    </footer>
  </div>
</template>
