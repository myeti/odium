<script lang="ts">
export const meta = {
  title: 'Group',
  description:
    'A DisclosureGroup draws consecutive disclosures as one bordered block, separated by rules. Each one opens on its own.',
}
</script>

<script setup lang="ts">
import { Disclosure, DisclosureGroup } from '@odium-ui/vue'
</script>

<template>
  <DisclosureGroup>
    <Disclosure title="Notifications" subtitle="Email, Slack and webhooks">
      <p>Choose which events notify you, and where.</p>
    </Disclosure>
    <Disclosure title="Data retention" subtitle="Currently one year">
      <p>Older data is aggregated by day, then deleted.</p>
    </Disclosure>
    <Disclosure title="API access" subtitle="2 active tokens">
      <p>Tokens read your dashboards; revoke the ones you no longer use.</p>
    </Disclosure>
  </DisclosureGroup>
</template>
