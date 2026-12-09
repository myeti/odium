<script setup lang="ts">
// A native <details>: keyboard and screen reader support come with it.
// `open` follows the element through its `toggle` event, so a closed
// sibling of an exclusive group (`name`) updates its v-model too.
import { computed, inject } from 'vue'
import Icon from '../_internal/Icon.vue'
import { disclosureGroupKey } from '../disclosure-group/context'

defineOptions({ name: 'OdDisclosure' })

const props = defineProps<{
  title: string
  subtitle?: string
  // Shared by exclusive items: opening one closes the others.
  name?: string
}>()

const open = defineModel<boolean>('open', { default: false })

const group = inject(disclosureGroupKey, null)
const name = computed(() => props.name ?? group?.value)

function onToggle(event: Event) {
  open.value = (event.target as HTMLDetailsElement).open
}
</script>

<template>
  <details class="disclosure" :open="open" :name="name" @toggle="onToggle">
    <summary class="disclosure_summary">
      <span class="disclosure_chevron"><Icon name="chevronRight" /></span>
      <span class="disclosure_text">
        <span class="disclosure_title"
          ><slot name="title">{{ title }}</slot></span
        >
        <span v-if="subtitle" class="disclosure_subtitle">{{ subtitle }}</span>
      </span>
    </summary>
    <div class="disclosure_body">
      <slot />
    </div>
  </details>
</template>
