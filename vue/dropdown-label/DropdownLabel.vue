<script setup lang="ts">
// A caption above a group of items. Not an item: skipped by the keyboard.
defineOptions({ name: 'OdDropdownLabel' })
</script>

<template>
  <div class="dropdown_label" role="presentation"><slot /></div>
</template>
