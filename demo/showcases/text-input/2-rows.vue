<script lang="ts">
export const meta = {
  title: 'Rows and max rows',
  description:
    'rows sets the minimum height, max-rows the height beyond which the textarea scrolls. One row grows like a chat input; a cap keeps long text from pushing the page.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, TextInput } from '@odium-ui/vue'

const message = ref('')
const notes = ref('Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6\nLine 7')
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Message" hint="1 row, grows">
        <TextInput v-model="message" name="message" :rows="1" placeholder="Type a message" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Notes" hint="1 row minimum, scrolls beyond 5">
        <TextInput v-model="notes" name="notes" :rows="1" :max-rows="5" />
      </Field>
    </GridItem>
  </Grid>
</template>
