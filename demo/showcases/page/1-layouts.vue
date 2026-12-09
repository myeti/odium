<script lang="ts">
export const meta = {
  title: 'Layouts',
  description:
    'Three layouts, set with the layout prop. Default: a scrolling page. Paper: a centered reading column. Screen: the page is the viewport and never scrolls, its content fills it and scrolls inside.',
}
</script>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { Button, DescriptionItem, DescriptionList } from '@odium-ui/vue'
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem label="default">
      <div class="stack small">
        <p class="text">Dashboards, settings: the page scrolls, its header stays on top.</p>
        <div class="stack row">
          <Button small soft to="/overview" :icon-right="ArrowRight">Overview</Button>
        </div>
      </div>
    </DescriptionItem>
    <DescriptionItem label="paper">
      <div class="stack small">
        <p class="text">
          Reading: a centered column (46rem), the header and the footer lined up on it, an aside in the margin.
        </p>
        <div class="stack row">
          <Button small soft to="/styleguide/foundations/principles" :icon-right="ArrowRight">Principles</Button>
        </div>
      </div>
    </DescriptionItem>
    <DescriptionItem label="screen">
      <div class="stack small">
        <p class="text">
          Apps: editors, canvases, inboxes, consoles. The page is exactly the viewport; panes fill it and scroll on
          their own. A scrolling page again on phones.
        </p>
        <div class="stack row">
          <Button small soft to="/customers" :icon-right="ArrowRight">Customers</Button>
        </div>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
