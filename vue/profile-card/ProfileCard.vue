<script setup lang="ts">
import Avatar from '../avatar/Avatar.vue'

defineOptions({ name: 'OdProfileCard' })

defineProps<{
  name: string
  role?: string
  // Image URL. Falls back to the name's initials.
  avatar?: string
  stats?: { label: string; value: string | number }[]
}>()
</script>

<template>
  <article class="profile-card">
    <div class="profile-card_header">
      <Avatar class="profile-card_avatar" :name="name" :src="avatar" decorative />
      <div class="profile-card_identity">
        <h3 class="profile-card_name">{{ name }}</h3>
        <p v-if="role" class="profile-card_role">{{ role }}</p>
      </div>
    </div>
    <div v-if="$slots.default" class="profile-card_body"><slot /></div>
    <dl v-if="stats?.length" class="profile-card_stats">
      <div v-for="stat in stats" :key="stat.label" class="profile-card_stat">
        <dt class="profile-card_stat-label">{{ stat.label }}</dt>
        <dd class="profile-card_stat-value">{{ stat.value }}</dd>
      </div>
    </dl>
    <div v-if="$slots.actions" class="profile-card_actions"><slot name="actions" /></div>
  </article>
</template>
