// Segmented control: one selected option (radios), or several with
// `multiple` (checkboxes). Native inputs give the keyboard behavior: arrow
// keys (following the reading direction) for radios, Space for checkboxes.
import type { ComponentPropsWithRef, ReactNode, Ref } from 'react'
import { cx, normalizeOptions } from '../../utils'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'

// A plain value (used as its own label) or an object.
export type ToggleInputOption<V = string> = V | { label: string; value: V; disabled?: boolean }

type NativeProps = Omit<ComponentPropsWithRef<'div'>, keyof ControlProps | 'defaultValue' | 'onChange'>

type Common<V> = ControlProps &
  NativeProps & {
    options: readonly ToggleInputOption<V>[]
    // Segments share the full width.
    stretch?: boolean
    name?: string
    // Replaces the group; receives the props to spread on your container.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

type Single<V> = { multiple?: false; value?: V | null; defaultValue?: V | null; onChange?: (value: V | null) => void }
type Multiple<V> = { multiple: true; value?: V[]; defaultValue?: V[]; onChange?: (value: V[]) => void }

export type ToggleInputProps<V = string> = Common<V> & (Single<V> | Multiple<V>)

// Values that aren't strings or numbers are submitted as their index.
const domValue = (v: unknown, i: number) => (typeof v === 'string' || typeof v === 'number' ? String(v) : String(i))

export function ToggleInput<V = string>(props: ToggleInputProps<V>) {
  const {
    id,
    schema,
    icon,
    left,
    right,
    required,
    disabled,
    requiredMessage,
    small,
    className,
    style,
    main,
    danger,
    warn,
    success,
    invert,
    soft,
    plain,
    options,
    multiple,
    stretch,
    name,
    value: valueProp,
    defaultValue,
    onChange,
    renderMain,
    ...native
  } = props
  const [value, setValue] = useControllable<V | V[] | null>(
    valueProp,
    defaultValue ?? (multiple ? [] : null),
    onChange as (value: V | V[] | null) => void,
  )
  const selected = multiple ? (Array.isArray(value) ? value : []) : value == null ? [] : [value as V]
  const items = normalizeOptions(options)
  const firstEnabled = items.findIndex((o) => !o.disabled)
  const validityIndex = firstEnabled === -1 ? 0 : firstEnabled
  // Checkboxes have no group `required`: handled by the control.
  const {
    field,
    id: groupId,
    el,
    boxProps,
    controlProps,
  } = useControl(props, value, { group: true, customRequired: multiple })

  // `id` and ARIA go on the group; `disabled` and the native `required` on
  // each input.
  const { disabled: _disabled, required: _required, 'aria-required': _ariaRequired, ...groupProps } = controlProps

  const select = (v: V, checked: boolean) => {
    if (!multiple) return setValue(v)
    setValue(checked ? [...(selected as V[]), v] : (selected as V[]).filter((x) => x !== v))
  }

  return (
    <InputBox {...boxProps} bare>
      {renderMain ? (
        renderMain(groupProps)
      ) : (
        <div
          className={cx('toggle-input', stretch && 'stretch')}
          role={multiple ? 'group' : 'radiogroup'}
          aria-labelledby={field?.labelId}
          {...native}
          {...groupProps}
          aria-required={required || undefined}
        >
          {items.map((o, i) => (
            <label key={i} className={cx('toggle-input_option', o.disabled && 'disabled')}>
              <input
                // The first enabled input carries the group's validity.
                ref={i === validityIndex ? (el as Ref<HTMLInputElement>) : undefined}
                className="toggle-input_control"
                type={multiple ? 'checkbox' : 'radio'}
                name={multiple ? name : (name ?? groupId)}
                value={domValue(o.value, i)}
                checked={selected.includes(o.value)}
                required={!multiple && required}
                disabled={disabled || o.disabled}
                onChange={(e) => select(o.value, e.target.checked)}
              />
              <span className="toggle-input_label">{o.label}</span>
            </label>
          ))}
        </div>
      )}
    </InputBox>
  )
}
