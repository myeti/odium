<script setup lang="ts">
import { ref } from 'vue'
import Icon from '../_internal/Icon.vue'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdSecretInput', inheritAttrs: false })

const props = withDefaults(defineProps<ControlProps & { revealLabel?: string }>(), {
  revealLabel: 'Show password',
})

const value = defineModel<string>({ default: '' })
const revealed = ref(false)

const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value)
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <input
        ref="el"
        v-model="value"
        class="input_control secret-input_control"
        :type="revealed ? 'text' : 'password'"
        v-bind="controlAttrs"
      />
    </slot>
    <template #extra>
      <button
        class="input_button"
        type="button"
        :aria-pressed="revealed"
        :aria-label="revealLabel"
        :disabled="disabled"
        @click="revealed = !revealed"
      >
        <Icon :name="revealed ? 'eyeOff' : 'eye'" />
      </button>
    </template>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
