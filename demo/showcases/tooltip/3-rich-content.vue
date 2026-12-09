<script lang="ts">
export const meta = {
  title: 'Rich content',
  description:
    'The content slot replaces text: a bold title and data rows of a swatch, a label and a value, as in the charts. Keep it supplementary: never the only way to get the information.',
}
</script>

<script setup lang="ts">
import { Info } from '@lucide/vue'
import { Button, Tooltip } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Tooltip placement="end">
      <Button soft :icon-left="Info">Revenue</Button>
      <template #content>
        <div class="tooltip_title">Revenue, Q3</div>
        <div class="tooltip_item">
          <span class="tooltip_swatch" style="--od-tooltip-swatch: var(--od-color-chart-1)" />
          <span class="tooltip_label">2026</span>
          <span class="tooltip_value">€12,400</span>
        </div>
        <div class="tooltip_item">
          <span class="tooltip_swatch" style="--od-tooltip-swatch: var(--od-color-chart-2)" />
          <span class="tooltip_label">2025</span>
          <span class="tooltip_value">€9,800</span>
        </div>
      </template>
    </Tooltip>
  </div>
</template>
