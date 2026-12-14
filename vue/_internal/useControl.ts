// Shared behavior of every input control: id, Field wiring, validation
// (Standard Schema + native constraints), touched / valid / invalid state, and
// the combobox binding used by <Suggestions>.
import {
  computed,
  inject,
  mergeProps,
  onUnmounted,
  ref,
  shallowRef,
  toRaw,
  useAttrs,
  useId,
  watch,
  watchEffect,
  type Component,
  type Ref,
} from 'vue'
import { isEmpty, onInvalid, toneClasses, validate, type Schema, type ToneProps } from '../../utils'
import { fieldKey, type ControlBinding } from '../field/context'

// Props common to all controls.
export type ControlProps = ToneProps & {
  id?: string
  schema?: Schema
  icon?: string | Component
  required?: boolean
  disabled?: boolean
  // Message when `required` and empty, for controls without a native
  // `required` (groups, tags…). Native controls use the browser's message.
  requiredMessage?: string
  // Small size: as a small Button (2rem high).
  small?: boolean
}

type Options = {
  // The control handles `required` itself (no native support).
  customRequired?: boolean
  // Group control (Checkboxes…): the Field label can't target an id.
  group?: boolean
  // Enables <Suggestions> on this control.
  suggest?: Omit<ControlBinding, 'anchor' | 'input'>
}

export function useControl(props: ControlProps, value: Ref<unknown>, options: Options = {}) {
  const field = inject(fieldKey, null)
  const autoId = useId()
  const id = computed(() => props.id ?? field?.id.value ?? autoId)

  // Element carrying the validity (the native input, or a group's first input).
  const el = shallowRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>(null)
  // The `.input` box, anchor for suggestions.
  const box = shallowRef<{ $el: HTMLElement } | null>(null)
  const touched = ref(false)
  const message = ref<string>()

  let run = 0
  watch(
    [value, el, () => props.schema, () => props.required],
    async () => {
      if (!el.value) return
      const current = ++run
      let schemaMessage: string | undefined
      try {
        schemaMessage = await validate(props.schema, toRaw(value.value))
      } catch {
        schemaMessage = undefined
      }
      const target = el.value
      if (current !== run || !target) return
      const requiredMessage =
        options.customRequired && props.required && isEmpty(value.value)
          ? (props.requiredMessage ?? 'Please fill out this field.')
          : ''
      target.setCustomValidity(schemaMessage ?? requiredMessage)
      message.value = target.validationMessage || undefined
    },
    { immediate: true, deep: true, flush: 'post' },
  )

  const invalid = computed(() => (touched.value && !!message.value) || !!field?.error.value)
  const valid = computed(() => touched.value && !invalid.value && !!(props.schema || props.required))

  if (field) {
    watchEffect(() => (field.message.value = touched.value ? message.value : undefined))
    if (options.group) field.labelFor.value = false
    if (options.suggest) {
      field.control.value = {
        ...options.suggest,
        anchor: () => box.value?.$el ?? null,
        input: () => el.value,
      }
    }
    onUnmounted(() => {
      field.message.value = undefined
      field.labelFor.value = true
      if (options.suggest) field.control.value = null
    })
  }

  const describedBy = computed(() => [field?.hintId.value, field?.errorId].filter(Boolean).join(' ') || undefined)

  // Controls set `inheritAttrs: false`: `class` and `style` go on the box,
  // every other attribute on the native control.
  const attrs = useAttrs()

  // Bound on the `.input` box: marks the control touched on blur and when a
  // form submission finds it invalid (`invalid` doesn't bubble: capture); the
  // browser's bubble is replaced by the Field's error.
  const boxAttrs = computed(() => ({
    class: [attrs.class, toneClasses(props), { small: props.small }],
    style: attrs.style,
    onFocusout: (event: FocusEvent) => {
      if ((event.currentTarget as HTMLElement | null)?.contains(event.relatedTarget as Node | null)) return
      touched.value = true
    },
    onInvalidCapture: (event: Event) => {
      touched.value = true
      onInvalid(event)
    },
  }))

  // Bound on the native control.
  const controlAttrs = computed(() => {
    const suggestions = field?.suggestions.value
    const { class: _class, style: _style, ...rest } = attrs
    const base = {
      ...rest,
      id: id.value,
      required: options.customRequired ? undefined : props.required,
      disabled: props.disabled,
      'aria-describedby': describedBy.value,
      'aria-invalid': invalid.value || undefined,
      'aria-required': options.customRequired && props.required ? true : undefined,
    }
    if (!options.suggest || !suggestions) return base
    return mergeProps(base, {
      role: 'combobox',
      'aria-autocomplete': 'list' as const,
      'aria-expanded': suggestions.open.value,
      'aria-controls': suggestions.listId,
      'aria-activedescendant': suggestions.activeId.value,
      onKeydown: suggestions.onKeydown,
    })
  })

  return { field, id, el, box, touched, valid, invalid, describedBy, boxAttrs, controlAttrs }
}
