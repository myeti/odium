<script lang="ts">
export const meta = {
  title: 'The app menu',
  description:
    "This app's side menu is the live example: one MainMenu per document, placed before the Page. Retract it with the button on its edge, attach it to the viewport edge below or from Settings; below tablet it becomes a drawer.",
}
</script>

<script setup lang="ts">
import { CodeBlock, DescriptionItem, DescriptionList, SwitchInput } from '@odium-ui/vue'
import { settings } from '../../settings'

const code = `<MainMenu v-model:retracted="retracted" :attached="attached">
  <template #header><Brand title="Acme" logo="/logo.svg" /></template>
  <Nav>
    <NavItem title="Home" to="/" :icon="House" />
  </Nav>
  <template #footer><UserCard username="Ada Lovelace" /></template>
</MainMenu>
<Page>…</Page>`
</script>

<template>
  <SwitchInput v-model="settings.attached" label="Attach the menu to the edge" />
  <DescriptionList inline divided>
    <DescriptionItem label="Floating">The default: a gap around it, all corners rounded.</DescriptionItem>
    <DescriptionItem label="Attached">Full height against the edge, square corners.</DescriptionItem>
    <DescriptionItem label="Retracted">
      A narrow rail: the logo, the nav icons (titles as tooltips, tags as dots) and the avatar.
    </DescriptionItem>
    <DescriptionItem label="Below tablet">
      An off-canvas drawer, always expanded, opened by the page header's menu button; Escape, a click outside or a
      followed link closes it.
    </DescriptionItem>
  </DescriptionList>
  <CodeBlock :code="code" title="App.vue" language="vue" />
  <!-- demo -->
  <p class="text muted small">
    The drawer's state is shared with the PageHeader through a store: a second <code>MainMenu</code> in the page would
    fight over it. Its parts are shown below, outside a menu.
  </p>
  <!-- /demo -->
</template>
