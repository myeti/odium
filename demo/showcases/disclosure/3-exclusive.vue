<script lang="ts">
export const meta = {
  title: 'Exclusive',
  description:
    'An accordion: in an exclusive group, opening an item closes the open one (native details sharing a name). Standalone disclosures with the same name behave alike.',
}
</script>

<script setup lang="ts">
import { Disclosure, DisclosureGroup } from '@odium-ui/vue'

const faq = [
  { q: 'Can I export my dashboards?', a: 'Yes: every panel exports to CSV and PNG, and whole dashboards to PDF.' },
  { q: 'How long is data kept?', a: 'Seven days on the Free plan, a year on Pro, as long as you need on Enterprise.' },
  {
    q: 'Is single sign-on supported?',
    a: 'SAML and OIDC are available on the Enterprise plan, with SCIM provisioning.',
  },
]
</script>

<template>
  <DisclosureGroup exclusive>
    <Disclosure v-for="(item, i) in faq" :key="item.q" :title="item.q" :open="i === 0">
      <p>{{ item.a }}</p>
    </Disclosure>
  </DisclosureGroup>
  <Disclosure name="billing" title="Invoices">
    <p>Sent on the first of every month.</p>
  </Disclosure>
  <Disclosure name="billing" title="Payment method">
    <p>A card or a bank transfer.</p>
  </Disclosure>
</template>
