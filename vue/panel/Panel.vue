<script setup lang="ts">
import { toneClasses, type ToneProps } from '../../utils'
import Heading from '../heading/Heading.vue'

defineOptions({ name: 'OdPanel' })

const props = defineProps<
  ToneProps & {
    title?: string
    subtitle?: string
    // Corner brackets, like a display's frame (in the tone, or muted).
    framed?: boolean
    // Takes the remaining height of a column (a screen page, a filled Grid
    // cell); its body becomes a column too.
    fill?: boolean
    // The body scrolls; the header and the footer stay.
    scroll?: boolean
    // The body has no padding: its content (a List, a Table) reaches the
    // panel's edges.
    fit?: boolean
  }
>()
</script>

<template>
  <section class="panel" :class="[...toneClasses(props), { framed, fill, scroll, fit }]">
    <Heading
      v-if="title || subtitle || $slots.header"
      class="panel_header"
      :level="3"
      :title="title"
      :subtitle="subtitle"
    >
      <template v-if="$slots.header" #right><slot name="header" /></template>
    </Heading>
    <div class="panel_body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="panel_footer">
      <slot name="footer" />
    </footer>
  </section>
</template>
