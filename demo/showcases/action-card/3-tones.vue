<script lang="ts">
export const meta = {
  title: 'Tones',
  description: "A tone colors the icon's tinted square: main (the default), success, warn, danger or invert.",
  bare: true,
}
</script>

<script setup lang="ts">
import { Palette, ShieldAlert, Sparkles, Terminal, UserPlus } from '@lucide/vue'
import { ActionCard, Grid, GridItem } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem><ActionCard title="Explore templates" description="Main" :icon="Sparkles" main /></GridItem>
    <GridItem><ActionCard title="Invite your team" description="Success" :icon="UserPlus" success /></GridItem>
    <GridItem><ActionCard title="Customize the theme" description="Warn" :icon="Palette" warn /></GridItem>
    <GridItem><ActionCard title="Review alerts" description="Danger" :icon="ShieldAlert" danger /></GridItem>
    <GridItem><ActionCard title="Open the console" description="Invert" :icon="Terminal" invert /></GridItem>
  </Grid>
</template>
