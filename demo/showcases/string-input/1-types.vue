<script lang="ts">
export const meta = {
  title: 'Types',
  description:
    'One line of text. The type picks the mobile keyboard and the native check: text (default), email, url, tel or search. Use autocomplete so browsers can fill it in.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, StringInput } from '@odium-ui/vue'

const name = ref('')
const email = ref('')
const website = ref('')
const phone = ref('')
const query = ref('')
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Name" hint="text">
        <StringInput v-model="name" name="name" autocomplete="name" placeholder="Ada Lovelace" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Email" hint="email">
        <StringInput v-model="email" name="email" type="email" autocomplete="email" placeholder="ada@acme.dev" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Website" hint="url">
        <StringInput v-model="website" name="website" type="url" autocomplete="url" placeholder="https://acme.dev" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Phone" hint="tel">
        <StringInput v-model="phone" name="phone" type="tel" autocomplete="tel" placeholder="+33 1 23 45 67 89" />
      </Field>
    </GridItem>
    <GridItem :span-cols="2">
      <Field label="Search" hint="search">
        <StringInput v-model="query" name="q" type="search" placeholder="Reports, people, settings…" />
      </Field>
    </GridItem>
  </Grid>
</template>
