<script lang="ts">
export const meta = {
  title: 'Inside a block',
  description:
    'Levels 4 to 6 title the groups of a block, such as the sections of a panel: they have no spacing of their own, the layout (a stack) spaces them. A title-id lets the group be named by its heading.',
}
</script>

<script setup lang="ts">
import { useId } from 'vue'
import { Button, DescriptionItem, DescriptionList, Heading } from '@odium-ui/vue'

const billing = useId()
</script>

<template>
  <div class="stack large divided">
    <div class="stack small">
      <Heading :level="4" title="Account" subtitle="Who owns this workspace" />
      <DescriptionList inline>
        <DescriptionItem label="Owner" value="Ada Lovelace" />
        <DescriptionItem label="Created" value="March 2024" />
      </DescriptionList>
    </div>
    <section class="stack small" :aria-labelledby="billing">
      <Heading :level="4" :title-id="billing" title="Billing">
        <template #right>
          <Button small soft>Change plan</Button>
        </template>
      </Heading>
      <p class="text muted">Pro plan, renewed every month.</p>
    </section>
  </div>
</template>
