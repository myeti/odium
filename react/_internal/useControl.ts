// Shared behavior of every input control: id, Field wiring, validation
// (Standard Schema + native constraints), touched / valid / invalid state, and
// the combobox binding used by <Suggestions>.
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
} from 'react'
import { cx, isEmpty, onInvalid, toneClasses, validate, type Schema, type ToneProps } from '../../utils'
import { useField } from '../field/context'
import { useLatest } from './useLatest'

// Props common to all controls.
export type ControlProps = ToneProps & {
  id?: string
  schema?: Schema
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  left?: ReactNode
  right?: ReactNode
  required?: boolean
  disabled?: boolean
  // Message when `required` and empty, for controls without a native
  // `required` (groups, tags…). Native controls use the browser's message.
  requiredMessage?: string
  // Small size: as a small Button (2rem high).
  small?: boolean
  className?: string
  style?: CSSProperties
}

type Options = {
  // The control handles `required` itself (no native support).
  customRequired?: boolean
  // Group control (Checkboxes…): the Field label can't target an id.
  group?: boolean
  // Enables <Suggestions> on this control.
  suggest?: { query: string; pick: (value: string) => void; exclude?: readonly string[] }
}

type ValidityElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

export function useControl(props: ControlProps, value: unknown, options: Options = {}) {
  const field = useField()
  const autoId = useId()
  const id = props.id ?? field?.id ?? autoId

  // Element carrying the validity (the native input, or a group's first input).
  const el = useRef<ValidityElement>(null)
  // The `.input` box, anchor for suggestions.
  const box = useRef<HTMLDivElement>(null)
  const [touched, setTouched] = useState(false)
  const [message, setMessage] = useState<string>()

  useEffect(() => {
    if (!el.current) return
    let cancelled = false
    validate(props.schema, value)
      .then((schemaMessage) => {
        const target = el.current
        if (cancelled || !target) return
        const requiredMessage =
          options.customRequired && props.required && isEmpty(value)
            ? (props.requiredMessage ?? 'Please fill out this field.')
            : ''
        target.setCustomValidity(schemaMessage ?? requiredMessage)
        setMessage(target.validationMessage || undefined)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [value, props.schema, props.required, props.requiredMessage, options.customRequired])

  const setFieldMessage = field?.setMessage
  useEffect(() => {
    setFieldMessage?.(touched ? message : undefined)
  }, [setFieldMessage, touched, message])
  useEffect(() => () => setFieldMessage?.(undefined), [setFieldMessage])

  const setLabelFor = field?.setLabelFor
  useEffect(() => {
    if (!options.group || !setLabelFor) return
    setLabelFor(false)
    return () => setLabelFor(true)
  }, [options.group, setLabelFor])

  // Latest `pick`, so the registered binding doesn't change on every render.
  // Only syncs into Field when a sibling <Suggestions> is mounted, avoiding
  // an extra Field + input re-render on every keystroke otherwise.
  const pick = useLatest(options.suggest?.pick)
  const setControl = field?.setControl
  const hasSuggestions = !!field?.suggestions
  const query = options.suggest?.query
  const exclude = options.suggest?.exclude
  const excludeKey = exclude?.join('\n')
  useEffect(() => {
    if (query === undefined || !setControl || !hasSuggestions) return
    setControl({ query, exclude, pick: (v) => pick.current?.(v), anchor: () => box.current, input: () => el.current })
    // `exclude` compared by content (a new array each render); `pick` is a stable ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setControl, hasSuggestions, query, excludeKey])
  useEffect(() => () => setControl?.(null), [setControl])

  const invalid = (touched && !!message) || !!field?.error
  const valid = touched && !invalid && !!(props.schema || props.required)
  const describedBy = [field?.hintId, field?.errorId].filter(Boolean).join(' ') || undefined
  const suggestions = options.suggest && field?.suggestions

  // Spread on the `.input` box: marks the control touched on blur and when a
  // form submission finds it invalid (`invalid` doesn't bubble: capture); the
  // browser's bubble is replaced by the Field's error.
  const boxProps = {
    ref: box,
    icon: props.icon,
    left: props.left,
    right: props.right,
    valid,
    invalid,
    disabled: props.disabled,
    className: cx(props.className, ...toneClasses(props), props.small && 'small'),
    style: props.style,
    onBlur: (event: FocusEvent<HTMLDivElement>) => {
      if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
      setTouched(true)
    },
    onInvalidCapture: (event: FormEvent) => {
      setTouched(true)
      onInvalid(event.nativeEvent)
    },
  }

  // Spread on the native control.
  const controlProps = {
    id,
    required: options.customRequired ? undefined : props.required,
    disabled: props.disabled,
    'aria-describedby': describedBy,
    'aria-invalid': invalid || undefined,
    'aria-required': options.customRequired && props.required ? true : undefined,
    ...(suggestions && {
      role: 'combobox',
      'aria-autocomplete': 'list' as const,
      'aria-expanded': suggestions.open,
      'aria-controls': suggestions.listId,
      'aria-activedescendant': suggestions.activeId,
      onKeyDown: suggestions.onKeyDown,
    }),
  }

  return { field, id, el, box, touched, valid, invalid, describedBy, boxProps, controlProps }
}
