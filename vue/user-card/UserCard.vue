<script setup lang="ts">
import Link from '../_internal/Link.vue'
import Avatar from '../avatar/Avatar.vue'

defineOptions({ name: 'OdUserCard' })

defineProps<{ username: string; email?: string; avatar?: string; to?: string | object }>()
</script>

<template>
  <Link :to="to" class="user-card">
    <Avatar class="user-card_avatar" :name="username" :src="avatar" decorative />
    <span class="user-card_text">
      <span class="user-card_name">{{ username }}</span>
      <span v-if="email" class="user-card_email">{{ email }}</span>
    </span>
  </Link>
</template>
