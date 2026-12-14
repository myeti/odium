<script lang="ts">
export const meta = {
  title: 'Label and hint',
  description:
    'A Field wraps one control: it gives it its id, so the label targets it, and links the hint and the error to it. Every control of this page goes in a Field.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, StringInput } from '@odium-ui/vue'

const name = ref('Ada Lovelace')
const email = ref('')
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Full name">
        <StringInput v-model="name" name="name" autocomplete="name" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Email" hint="Work address">
        <StringInput v-model="email" name="email" type="email" autocomplete="email" placeholder="ada@acme.dev" />
      </Field>
    </GridItem>
  </Grid>
  <!-- demo -->
  <p class="text muted small">
    Without a <code>label</code>, give the control an <code>aria-label</code>. One control per Field: a Field holds a
    single control (and its Suggestions).
  </p>
  <!-- /demo -->
</template>
