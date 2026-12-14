<script lang="ts">
export const meta = {
  title: 'AvatarGroup',
  description:
    'Overlapping avatars of a team or of participants. Beyond max (5 by default, the counter included), a "+N" counter says how many more. A list, named by label.',
}
</script>

<script setup lang="ts">
import { AvatarGroup } from '@odium-ui/vue'

const team = [
  'Ada Lovelace',
  'Alan Turing',
  'Grace Hopper',
  'Edsger Dijkstra',
  'Barbara Liskov',
  'Donald Knuth',
  'Radia Perlman',
].map((name) => ({ name }))
</script>

<template>
  <div class="stack row large">
    <AvatarGroup :items="team" :max="4" label="Team" size="small" />
    <AvatarGroup :items="team" label="Team" />
    <AvatarGroup :items="team.slice(0, 3)" label="Reviewers" size="large" />
    <AvatarGroup :items="team" :max="3" label="Équipe" more-label="{count} de plus" />
  </div>
  <!-- demo -->
  <p class="text muted small">
    <code>more-label</code> names the counter, <code>{count}</code> being replaced: "4 more" by default.
  </p>
  <!-- /demo -->
</template>
