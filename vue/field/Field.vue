<script setup lang="ts">
import { computed, provide, ref, shallowRef, useId } from 'vue'
import { fieldKey, type ControlBinding, type SuggestionsBinding } from './context'

defineOptions({ name: 'OdField' })

const props = defineProps<{ label?: string; id?: string; hint?: string; error?: string; inline?: boolean }>()

const autoId = useId()
const id = computed(() => props.id ?? autoId)
const labelId = computed(() => (props.label ? `${autoId}-label` : undefined))
const errorId = `${autoId}-error`
const hintId = computed(() => (props.hint ? `${autoId}-hint` : undefined))
const message = ref<string>()
const labelFor = ref(true)
const shownError = computed(() => props.error ?? message.value)

provide(fieldKey, {
  id,
  labelId,
  hintId,
  errorId,
  error: computed(() => props.error),
  message,
  labelFor,
  control: shallowRef<ControlBinding | null>(null),
  suggestions: shallowRef<SuggestionsBinding | null>(null),
})
</script>

<template>
  <div class="field" :class="{ inline, invalid: !!shownError }">
    <div v-if="label || hint" class="field_header">
      <label v-if="label" :id="labelId" class="field_label" :for="labelFor ? id : undefined">{{ label }}</label>
      <span v-if="hint" :id="hintId" class="field_hint">{{ hint }}</span>
    </div>
    <div class="field_body">
      <slot
        :id="id"
        :labelId="labelId"
        :describedby="[hintId, errorId].filter(Boolean).join(' ')"
        :invalid="!!shownError"
      />
    </div>
    <p :id="errorId" class="field_error" aria-live="polite">{{ shownError }}</p>
  </div>
</template>
