<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'OdNavGroup' })

defineProps<{ label: string }>()

const id = useId()
</script>

<template>
  <li class="nav-group">
    <span :id="id" class="nav-group_label">{{ label }}</span>
    <ul class="nav-group_list" :aria-labelledby="id">
      <slot />
    </ul>
  </li>
</template>
