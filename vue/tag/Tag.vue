<script setup lang="ts">
import type { Component } from 'vue'
import { toneClasses, type ToneProps } from '../../utils'
import Icon from '../_internal/Icon.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdTag' })

const props = withDefaults(
  defineProps<
    ToneProps & {
      // The text (or the default slot).
      label?: string
      icon?: string | Component
      // A remove button (emits `remove`).
      removable?: boolean
      removeLabel?: string
      round?: boolean
      small?: boolean
    }
  >(),
  { removeLabel: 'Remove' },
)

const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <span class="tag" :class="[...toneClasses(props), { round, small }]">
    <span v-if="icon" class="tag_icon"><Media :src="icon" /></span>
    <span class="tag_label"
      ><slot>{{ label }}</slot></span
    >
    <button
      v-if="removable"
      class="tag_remove"
      type="button"
      :aria-label="label ? `${removeLabel} ${label}` : removeLabel"
      @click="emit('remove')"
    >
      <Icon name="close" />
    </button>
  </span>
</template>
