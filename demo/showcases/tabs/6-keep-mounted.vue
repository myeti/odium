<script lang="ts">
export const meta = {
  title: 'Keep mounted',
  description:
    'Only the active panel is rendered by default. keep-mounted keeps the others mounted, hidden: they keep their state (a draft, a scroll position) when you come back.',
}
</script>

<script setup lang="ts">
import { Field, StringInput, Tab, Tabs } from '@odium-ui/vue'
</script>

<template>
  <Tabs keep-mounted label="Message">
    <Tab name="write" title="Write">
      <Field label="Subject">
        <StringInput placeholder="Type, switch tabs, come back" />
      </Field>
    </Tab>
    <Tab name="preview" title="Preview"><p>The draft is kept while you look here.</p></Tab>
  </Tabs>
</template>
