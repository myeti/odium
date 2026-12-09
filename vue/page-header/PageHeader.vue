<script setup lang="ts">
// The page's title row. Below `tablet`, after a MainMenu, it starts with the
// button opening the menu's drawer. `right` holds the page's actions (their
// own row on phones); `end`, the app's tools (search, notifications), always
// on the title's row.
import { onMounted, onUnmounted, shallowRef } from 'vue'
import { mainMenuDrawer } from '../../utils'
import Icon from '../_internal/Icon.vue'
import Button from '../button/Button.vue'
import Heading from '../heading/Heading.vue'

defineOptions({ name: 'OdPageHeader' })

withDefaults(defineProps<{ title?: string; subtitle?: string; menuLabel?: string }>(), { menuLabel: 'Menu' })

const drawer = shallowRef(mainMenuDrawer.initial())
let unsubscribe: (() => void) | undefined
onMounted(() => {
  drawer.value = mainMenuDrawer.get()
  unsubscribe = mainMenuDrawer.subscribe(() => (drawer.value = mainMenuDrawer.get()))
})
onUnmounted(() => unsubscribe?.())
</script>

<template>
  <header class="page-header">
    <Button
      class="page-header_menu"
      soft
      :aria-label="menuLabel"
      :aria-expanded="drawer.open"
      :aria-controls="drawer.id ?? undefined"
      @click="mainMenuDrawer.toggle($event.currentTarget as HTMLElement)"
    >
      <template #left><Icon name="menu" /></template>
    </Button>
    <Heading :level="1" :title="title" :subtitle="subtitle">
      <template v-if="$slots.left" #left><slot name="left" /></template>
      <template v-if="$slots.center" #center><slot name="center" /></template>
      <template v-if="$slots.right" #right><slot name="right" /></template>
    </Heading>
    <div v-if="$slots.end" class="page-header_end"><slot name="end" /></div>
  </header>
</template>
