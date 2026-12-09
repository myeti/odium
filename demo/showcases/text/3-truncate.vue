<script lang="ts">
export const meta = {
  title: 'Truncate',
  description:
    'One line, ending with an ellipsis when it runs out of room: for names and titles in cards, menus and table cells. Give the full text elsewhere (a title attribute, a detail page).',
}
</script>

<script setup lang="ts">
// Markup only: nothing to import.
</script>

<template>
  <p class="text truncate">
    Truncated: a long single line that ends with an ellipsis when it runs out of room in its container, whatever its
    length, instead of wrapping onto a second line.
  </p>
  <p class="text strong truncate" title="Annual budget review, finance and operations, second draft, with comments">
    Annual budget review, finance and operations, second draft, with comments from the board and the auditors
  </p>
</template>
