<script lang="ts">
export const meta = {
  title: 'Groups and scrolling',
  description:
    'NotificationGroups label the items by day. Given a height, the items scroll under the header and the group labels stick to the top.',
}
</script>

<script setup lang="ts">
import { CreditCard, Download, GitPullRequest, MessageSquare, ServerCrash, UserPlus } from '@lucide/vue'
import { Grid, GridItem, NotificationGroup, NotificationItem, NotificationList } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <NotificationList title="Notifications" style="--od-notification-list-max-height: 20rem">
        <NotificationGroup label="Today">
          <NotificationItem
            title="API errors above threshold"
            message="5xx responses reached 4.2% on eu-west-1."
            time="2 min"
            :icon="ServerCrash"
          />
          <NotificationItem title="Export ready" message="Revenue — Q4 2026.csv" time="3 h" :icon="Download" />
        </NotificationGroup>
        <NotificationGroup label="Yesterday">
          <NotificationItem
            title="New comment"
            message="Omar Haddad on “Churn by cohort”."
            time="18:40"
            :icon="MessageSquare"
          />
          <NotificationItem
            title="Payment received"
            message="Invoice #2026-114, Acme Corp."
            time="11:05"
            :icon="CreditCard"
          />
        </NotificationGroup>
        <NotificationGroup label="Earlier">
          <NotificationItem title="New member" message="Sam Lee joined Analytics." time="Dec 2" :icon="UserPlus" />
          <NotificationItem
            title="Pull request merged"
            message="feat(charts): stacked areas."
            time="Nov 28"
            :icon="GitPullRequest"
          />
        </NotificationGroup>
      </NotificationList>
    </GridItem>
  </Grid>
</template>
