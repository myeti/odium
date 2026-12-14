<script lang="ts">
export const meta = {
  title: 'Radius',
  description:
    'Small corners, larger as the element grows: s for tags and inner buttons, m for controls, buttons and menus, l for panels and dialogs, full for pills and avatars.',
}
</script>

<script setup lang="ts">
import { Avatar, Badge, Button, DescriptionItem, DescriptionList, Panel, Tag } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const values = useTokens(['radius-s', 'radius-m', 'radius-l', 'radius-full'])
</script>

<template>
  <!-- Each radius on the components that use it. -->
  <DescriptionList inline divided>
    <DescriptionItem>
      <template #label><code>radius-s</code></template>
      <div class="stack row">
        <Tag soft>Design</Tag>
        <code>inline code</code>
        <span class="text muted small">Tags, inner buttons, inline code — {{ values['radius-s'] }}</span>
      </div>
    </DescriptionItem>
    <DescriptionItem>
      <template #label><code>radius-m</code></template>
      <div class="stack row">
        <Button small soft>Button</Button>
        <span class="text muted small">Controls, buttons, menus — {{ values['radius-m'] }}</span>
      </div>
    </DescriptionItem>
    <DescriptionItem>
      <template #label><code>radius-l</code></template>
      <div class="stack">
        <Panel title="Panel" subtitle="Dialogs and popovers too" />
        <span class="text muted small">Panels, dialogs, popovers — {{ values['radius-l'] }}</span>
      </div>
    </DescriptionItem>
    <DescriptionItem>
      <template #label><code>radius-full</code></template>
      <div class="stack row">
        <Avatar name="Ada Lovelace" />
        <Badge main soft label="Pill" />
        <span class="text muted small">Pills, avatars, round buttons — {{ values['radius-full'] }}</span>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
