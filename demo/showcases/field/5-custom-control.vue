<script lang="ts">
export const meta = {
  title: 'Custom control',
  description:
    "For a control of your own, the Field's slot gives the id, the describedby to set on it and whether it is invalid. Here a native input in the library's input box.",
}
</script>

<script setup lang="ts">
import { Field } from '@odium-ui/vue'
</script>

<template>
  <Field v-slot="{ id, describedby, invalid }" label="Invoice reference" hint="INV- and 4 digits">
    <div class="input" :class="{ invalid }">
      <div class="input_main">
        <input
          :id="id"
          class="input_control"
          name="reference"
          pattern="INV-\d{4}"
          placeholder="INV-0042"
          :aria-describedby="describedby"
        />
      </div>
    </div>
  </Field>
  <!-- demo -->
  <p class="text muted small">
    The <code>.input</code> box also reacts to the native <code>:user-invalid</code> state: type a wrong reference and
    leave the field.
  </p>
  <!-- /demo -->
</template>
