<script setup lang="ts">
import type { Component } from 'vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdBrand' })

defineProps<{ title: string; subtitle?: string; logo?: string | Component }>()
</script>

<template>
  <div class="brand">
    <span v-if="logo || $slots.logo" class="brand_logo">
      <slot name="logo"><Media v-if="logo" :src="logo" /></slot>
    </span>
    <span class="brand_text">
      <span class="brand_title">{{ title }}</span>
      <span v-if="subtitle" class="brand_subtitle">{{ subtitle }}</span>
    </span>
  </div>
</template>
