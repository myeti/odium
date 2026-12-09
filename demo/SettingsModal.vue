<script setup lang="ts">
import { Button, Field, Modal, SwitchInput, ToggleInput } from '@odium-ui/vue'
import { settings } from './settings'

const open = defineModel<boolean>('open', { default: false })
</script>

<template>
  <Modal
    v-model:open="open"
    placement="center"
    title="Settings"
    subtitle="Display of this demo, remembered on this device."
  >
    <div class="stack">
      <Field label="Theme" inline>
        <ToggleInput
          v-model="settings.theme"
          :options="[
            { label: 'Dark', value: 'dark' },
            { label: 'Light', value: 'light' },
          ]"
        />
      </Field>
      <Field label="Accent" inline hint="The gradient and the brand color">
        <ToggleInput
          v-model="settings.accent"
          :options="[
            { label: 'Nebula', value: 'nebula' },
            { label: 'Ember', value: 'ember' },
          ]"
        />
      </Field>
      <Field label="Direction" inline hint="Right-to-left mirrors the layout">
        <ToggleInput
          v-model="settings.dir"
          :options="[
            { label: 'Left to right', value: 'ltr' },
            { label: 'Right to left', value: 'rtl' },
          ]"
        />
      </Field>
      <Field label="Density" inline hint="Root font size: 14px or 16px">
        <ToggleInput
          v-model="settings.density"
          :options="[
            { label: 'Compact', value: 'compact' },
            { label: 'Comfortable', value: 'comfortable' },
          ]"
        />
      </Field>
      <Field label="Menu" inline>
        <SwitchInput v-model="settings.attached" label="Attached to the edge" />
      </Field>
    </div>
    <template #footer>
      <Button main plain small @click="open = false">Done</Button>
    </template>
  </Modal>
</template>
