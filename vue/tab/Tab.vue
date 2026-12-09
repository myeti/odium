<script setup lang="ts">
// One tab of <Tabs>: registers its button (rendered by Tabs) and renders its
// panel. The panel element is always there (so `aria-controls` always points
// to something); its content only while active, or with `keepMounted`.
import { computed, inject, onUnmounted, shallowRef, useId, type Component } from 'vue'
import { tabsKey, type TabEntry } from '../tabs/context'

defineOptions({ name: 'OdTab' })

const props = defineProps<{
  name: string
  title: string
  icon?: string | Component
  // Badge after the title (a count…).
  tag?: string
  disabled?: boolean
}>()

const tabs = inject(tabsKey, null)
const tabId = useId()
const panelId = useId()
const el = shallowRef<HTMLElement>()

if (tabs) {
  // Getters: Tabs reads the current props without them being copied.
  const entry: TabEntry = {
    get name() {
      return props.name
    },
    get title() {
      return props.title
    },
    get icon() {
      return props.icon
    },
    get tag() {
      return props.tag
    },
    get disabled() {
      return props.disabled
    },
    tabId,
    panelId,
    get el() {
      return el.value
    },
  }
  onUnmounted(tabs.register(entry))
}

const active = computed(() => tabs?.active.value === props.name)
</script>

<template>
  <div
    :id="panelId"
    ref="el"
    class="tabs_panel"
    role="tabpanel"
    :aria-labelledby="tabId"
    tabindex="0"
    :hidden="!active"
  >
    <slot v-if="active || tabs?.keepMounted.value" />
  </div>
</template>
