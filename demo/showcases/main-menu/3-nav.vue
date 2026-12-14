<script lang="ts">
export const meta = {
  title: 'Nav',
  description:
    "The menu's body: NavItems with an icon, a subtitle and a tag, under NavGroup labels. An item with nested NavItems toggles them, and opens when one of them becomes the current page.",
}
</script>

<script setup lang="ts">
import { Bell, ChartLine, FileText, House, Settings, Users } from '@lucide/vue'
import { Grid, GridItem, Nav, NavGroup, NavItem } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Nav label="Example navigation">
        <NavItem title="Home" :icon="House" active />
        <NavGroup label="Insights">
          <NavItem title="Analytics" subtitle="Traffic and conversions" :icon="ChartLine" />
          <NavItem title="Notifications" :icon="Bell" tag="3" />
        </NavGroup>
        <NavGroup label="Admin">
          <NavItem title="Users" :icon="Users" tag="New" />
          <NavItem title="Settings" :icon="Settings" />
        </NavGroup>
      </Nav>
    </GridItem>
    <GridItem>
      <Nav label="Example sub-items">
        <NavItem title="Reports" :icon="FileText" tag="2">
          <NavItem title="Monthly" active />
          <NavItem title="Quarterly" />
          <NavItem title="Custom" />
        </NavItem>
        <NavItem title="Users" :icon="Users">
          <NavItem title="Members" />
          <NavItem title="Invitations" />
        </NavItem>
      </Nav>
    </GridItem>
  </Grid>
  <!-- demo -->
  <p class="text muted small">
    With <code>to</code>, an item is a link (a <code>RouterLink</code> with vue-router, which sets <code>active</code>);
    without it, a button. Give each <code>Nav</code> of a page its own <code>label</code>.
  </p>
  <!-- /demo -->
</template>
