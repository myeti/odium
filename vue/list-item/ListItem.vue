<script setup lang="ts">
// With `to`, the title is a link stretched over the whole row; the actions
// stay clickable above it.
import { computed, type Component } from 'vue'
import { initials } from '../../utils'
import Link from '../_internal/Link.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdListItem' })

const props = defineProps<{
  title: string
  subtitle?: string
  icon?: string | Component
  // Image URL, or `true` for the title's initials.
  avatar?: true | string
  // Trailing text (date, amount, status…).
  meta?: string
  to?: string | object
  selected?: boolean
}>()

const fallback = computed(() => initials(props.title))
</script>

<template>
  <li class="list-item" :class="{ selected }" :aria-current="selected || undefined">
    <span v-if="$slots.leading || (icon && !avatar)" class="list-item_leading">
      <slot name="leading"><Media v-if="icon" :src="icon" /></slot>
    </span>
    <span v-else-if="avatar" class="list-item_avatar">
      <img v-if="typeof avatar === 'string'" :src="avatar" alt="" />
      <span v-else aria-hidden="true">{{ fallback }}</span>
    </span>
    <span class="list-item_text">
      <span class="list-item_title">
        <Link v-if="to" :to="to" class="list-item_link">{{ title }}</Link>
        <template v-else>{{ title }}</template>
      </span>
      <span v-if="subtitle" class="list-item_subtitle">{{ subtitle }}</span>
      <slot />
    </span>
    <span v-if="meta" class="list-item_meta">{{ meta }}</span>
    <span v-if="$slots.actions" class="list-item_actions"><slot name="actions" /></span>
  </li>
</template>
