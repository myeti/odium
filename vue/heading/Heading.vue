<script setup lang="ts">
import { toneClasses, type ToneProps } from '../../utils'

const props = withDefaults(
  defineProps<
    ToneProps & {
      title?: string
      subtitle?: string
      level?: 1 | 2 | 3 | 4 | 5 | 6
      titleId?: string
      // No room of its own around it (in a Stack…).
      flush?: boolean
    }
  >(),
  { level: 2 },
)

defineOptions({ name: 'OdHeading' })
</script>

<template>
  <div class="heading" :class="[...toneClasses(props), { flush }]">
    <div class="heading_left">
      <slot name="left" />
      <div v-if="title || subtitle" class="heading_text">
        <component :is="`h${level}`" v-if="title" :id="titleId" class="heading_title">{{ title }}</component>
        <p v-if="subtitle" class="heading_subtitle">{{ subtitle }}</p>
      </div>
    </div>
    <div v-if="$slots.center" class="heading_center">
      <slot name="center" />
    </div>
    <div v-if="$slots.right" class="heading_right">
      <slot name="right" />
    </div>
  </div>
</template>
