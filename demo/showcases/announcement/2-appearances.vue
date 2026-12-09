<script lang="ts">
export const meta = {
  title: 'Appearances',
  description:
    'Default: a border and a tint. soft: the tint only, quieter. plain: a solid background, for the one message that must stand out.',
}
</script>

<script setup lang="ts">
import { Announcement } from '@odium-ui/vue'
</script>

<template>
  <div class="stack small">
    <Announcement success title="Default">Border, icon and tint in the tone.</Announcement>
    <Announcement soft success title="Soft">Tinted background, no border.</Announcement>
    <Announcement plain success title="Plain">Solid background in the tone, contrasting text.</Announcement>
    <Announcement plain danger title="Plain danger">Your trial ends today.</Announcement>
  </div>
</template>
