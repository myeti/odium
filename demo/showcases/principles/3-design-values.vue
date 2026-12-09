<script lang="ts">
export const meta = {
  title: 'Design values',
  description:
    'Calm and compact: dark greys by default (a light theme too), content on slightly raised surfaces, one accent color, status colors only for status. Each value has its page.',
}
</script>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { Button, DescriptionItem, DescriptionList } from '@odium-ui/vue'

const values = [
  {
    label: 'Color',
    value: 'Greys for surfaces, lines and text, one accent from the brand color, status colors only for states.',
    page: 'color',
  },
  {
    label: 'Spacing',
    value: 'Tight but regular: a short scale, about doubling. Everything in rem, so the density zooms it all.',
    page: 'spacing',
  },
  {
    label: 'Shape',
    value: 'Small corners; elevation from soft shadows rather than heavy borders.',
    page: 'shape',
  },
  {
    label: 'Typography',
    value: 'One sans family, one mono, a compact type scale; text at 1rem.',
    page: 'typography',
  },
  { label: 'Motion', value: 'Short and functional; none under reduced motion.', page: 'motion' },
]
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="item in values" :key="item.page" :label="item.label">
      <div class="stack small">
        <p class="text">{{ item.value }}</p>
        <div class="stack row">
          <Button :to="`/styleguide/foundations/${item.page}`" small soft :icon-right="ArrowRight">
            {{ item.label }}
          </Button>
        </div>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
