<script setup lang="ts">
// One pair of a DescriptionList: the label (`label` or the `label` slot) and
// its value (`value` or the default slot).
defineOptions({ name: 'OdDescriptionItem' })

defineProps<{ label?: string; value?: string | number }>()
</script>

<template>
  <div class="description-item">
    <dt class="description-item_term">
      <slot name="label">{{ label }}</slot>
    </dt>
    <dd class="description-item_details">
      <slot>{{ value }}</slot>
    </dd>
  </div>
</template>
