<script lang="ts">
export const meta = {
  title: 'Combined',
  description:
    'Modifiers combine: a strong name over a muted, extra small email in a table cell; a muted, small date under a title.',
}
</script>

<script setup lang="ts">
// Markup only: nothing to import.
</script>

<template>
  <div>
    <p class="text strong">Ada Lovelace</p>
    <p class="text muted xsmall">ada@example.com</p>
  </div>
  <div>
    <p class="text">Quarterly report</p>
    <p class="text muted small">Updated 2 minutes ago</p>
  </div>
  <p class="text">
    Inline too: 1,204 orders, <span class="text strong">+12%</span>{{ ' '
    }}<span class="text muted small">since last month</span>.
  </p>
</template>
