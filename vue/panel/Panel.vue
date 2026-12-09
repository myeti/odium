<script setup lang="ts">
import { toneClasses, type ToneProps } from '../../utils'
import Heading from '../heading/Heading.vue'

defineOptions({ name: 'OdPanel' })

const props = defineProps<ToneProps & { title?: string; subtitle?: string }>()
</script>

<template>
  <section class="panel" :class="toneClasses(props)">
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
