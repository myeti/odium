<script setup lang="ts">
// From `tablet` up: a side menu, retractable to a rail. Below: an off-canvas
// drawer, opened by the PageHeader's menu button (utils/main-menu), closed by
// Escape, a pointer outside it, its own toggle or following one of its links.
import { computed, onMounted, onUnmounted, provide, ref, shallowRef, useId, watch } from 'vue'
import { drawerQuery, mainMenuDrawer } from '../../utils'
import { mainMenuKey } from './context'

defineOptions({ name: 'OdMainMenu' })

withDefaults(defineProps<{ toggleLabel?: string; attached?: boolean }>(), { toggleLabel: 'Toggle menu' })

const retracted = defineModel<boolean>('retracted', { default: false })
const id = useId()
const root = ref<HTMLElement>()

// Client only: matchMedia doesn't exist during server rendering.
const small = ref(false)
let media: MediaQueryList | undefined
const drawer = shallowRef(mainMenuDrawer.initial())
// A drawer is never a rail.
const rail = computed(() => retracted.value && !small.value)

provide(mainMenuKey, { retracted: rail, expand: () => (retracted.value = false) })

// Read live by the handlers: the viewport may have changed since the last
// `change` event.
const isSmall = () => !!media?.matches

function toggle() {
  if (isSmall()) mainMenuDrawer.close(true)
  else retracted.value = !retracted.value
}

const onPointerDown = (event: PointerEvent) => {
  if (isSmall() && drawer.value.open && !root.value?.contains(event.target as Node)) mainMenuDrawer.close()
}
const onKeydown = (event: KeyboardEvent) => {
  if (isSmall() && drawer.value.open && event.key === 'Escape') mainMenuDrawer.close(true)
}
// Following a link navigates away from the drawer.
function onClick(event: MouseEvent) {
  if (isSmall() && (event.target as Element).closest('a[href]')) mainMenuDrawer.close()
}

// Opened: the focus moves into the drawer.
watch(
  () => drawer.value.open,
  (open) => {
    if (open && isSmall()) {
      root.value?.querySelector<HTMLElement>('.main-menu_body :is(a[href], button:not(:disabled))')?.focus()
    }
  },
  { flush: 'post' },
)

let cleanup: (() => void)[] = []
const onMedia = () => {
  small.value = !!media?.matches
  if (!small.value) mainMenuDrawer.close()
}
onMounted(() => {
  media = matchMedia(drawerQuery)
  onMedia()
  media.addEventListener('change', onMedia)
  cleanup = [
    mainMenuDrawer.register(id),
    mainMenuDrawer.subscribe(() => (drawer.value = mainMenuDrawer.get())),
    () => media?.removeEventListener('change', onMedia),
  ]
  drawer.value = mainMenuDrawer.get()
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  cleanup.forEach((fn) => fn())
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <aside
    :id="id"
    ref="root"
    class="main-menu"
    :class="{ retracted: rail, attached, open: drawer.open }"
    @click="onClick"
  >
    <button
      class="main-menu_toggle"
      type="button"
      :aria-label="toggleLabel"
      :aria-expanded="small ? drawer.open : !retracted"
      :aria-controls="id"
      @click="toggle"
    >
      <svg class="main-menu_toggle-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path
          d="M10 3.5 5.5 8l4.5 4.5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
    <div v-if="$slots.header" class="main-menu_header">
      <slot name="header" />
    </div>
    <div class="main-menu_body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="main-menu_footer">
      <slot name="footer" />
    </div>
  </aside>
</template>
