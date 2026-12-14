<script lang="ts">
export const meta = {
  title: 'Floating',
  description:
    'On the top end corner of its positioned parent, with a ring: an Avatar, or the wrapper of a Popover or Dropdown trigger, like the bell in the header.',
}
</script>

<script setup lang="ts">
import { Avatar, Badge } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row large">
    <Avatar name="Ada Lovelace (2 new messages)" size="large">
      <Badge danger plain floating :count="2" />
    </Avatar>
    <Avatar name="Acme Corp (new)" square size="large">
      <Badge main plain floating label="New" />
    </Avatar>
  </div>
  <!-- demo -->
  <p class="text muted small">
    On an icon button, put the count in the button's <code>aria-label</code> ("Notifications, 3 unread") and hide the
    badge with <code>aria-hidden="true"</code>.
  </p>
  <!-- /demo -->
</template>
