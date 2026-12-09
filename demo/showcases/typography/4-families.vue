<script lang="ts">
export const meta = {
  title: 'Families',
  description:
    'One sans family, Inter when it is available, then the system font: Odium loads no font file. One mono family, for code and figures that must align.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from 'odium/vue'
import { useTokens } from '../../tokens'

const values = useTokens(['font-base', 'font-mono'])
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem>
      <template #label>
        <code>font-base</code>
      </template>
      <div class="stack small">
        <p class="text">The quick brown fox jumps over the lazy dog — 0123456789</p>
        <p class="text muted small">{{ values['font-base'] }}</p>
      </div>
    </DescriptionItem>
    <DescriptionItem>
      <template #label>
        <code>font-mono</code>
      </template>
      <div class="stack small">
        <!-- A token sample. -->
        <p class="text" :style="{ fontFamily: 'var(--od-font-mono)' }">
          The quick brown fox jumps over the lazy dog — 0123456789
        </p>
        <p class="text muted small">{{ values['font-mono'] }}</p>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
