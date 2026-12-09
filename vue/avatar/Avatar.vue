<script setup lang="ts">
// A picture, or the name's initials when there's none or it fails to load.
// Named by `name` (and its status), unless `decorative`: next to the visible
// name (UserCard…), it's hidden from assistive technology.
import { computed, ref, watch } from 'vue'
import { initials } from '../../utils'

defineOptions({ name: 'OdAvatar' })

const props = withDefaults(
  defineProps<{
    name: string
    // Image URL.
    src?: string
    size?: 'small' | 'medium' | 'large' | 'xlarge'
    // Rounded square (organizations, teams).
    square?: boolean
    status?: 'online' | 'busy' | 'away' | 'offline'
    // Read after the name; default: the status.
    statusLabel?: string
    decorative?: boolean
  }>(),
  { size: 'medium' },
)

const failed = ref(false)
watch(
  () => props.src,
  () => (failed.value = false),
)

const label = computed(() => (props.status ? `${props.name} (${props.statusLabel ?? props.status})` : props.name))
</script>

<template>
  <span
    class="avatar"
    :class="[size !== 'medium' && size, { square }]"
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : label"
    :aria-hidden="decorative || undefined"
  >
    <img v-if="src && !failed" class="avatar_image" :src="src" alt="" @error="failed = true" />
    <span v-else class="avatar_initials" aria-hidden="true">{{ initials(name) }}</span>
    <span v-if="status" class="avatar_status" :class="status" />
    <!-- E.g. a floating Badge. -->
    <slot />
  </span>
</template>
