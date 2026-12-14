import type { ComponentPropsWithRef, ReactNode, Ref } from 'react'
import { cx, normalizeOptions } from '../../utils'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'

// A plain value (used as its own label) or an object.
export type CheckboxesOption<V = string> = V | { label: string; value: V; hint?: string; disabled?: boolean }

type NativeProps = Omit<ComponentPropsWithRef<'div'>, keyof ControlProps | 'defaultValue' | 'onChange'>

export type CheckboxesProps<V = string> = ControlProps &
  NativeProps & {
    options: readonly CheckboxesOption<V>[]
    // Horizontal, wrapping layout.
    inline?: boolean
    name?: string
    value?: V[]
    defaultValue?: V[]
    onChange?: (value: V[]) => void
    // Replaces the group; receives the props to spread on your container.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

// Values that aren't strings or numbers are submitted as their index.
const domValue = (v: unknown, i: number) => (typeof v === 'string' || typeof v === 'number' ? String(v) : String(i))

export function Checkboxes<V = string>(props: CheckboxesProps<V>) {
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
    inline,
    name,
    value: valueProp,
    defaultValue = [],
    onChange,
    renderMain,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const {
    field,
    id: groupId,
    el,
    boxProps,
    controlProps,
  } = useControl(props, value, { group: true, customRequired: true })

  // `id` and ARIA go on the group; `disabled` on each checkbox.
  const { disabled: _disabled, required: _required, ...groupProps } = controlProps
  const items = normalizeOptions(options)
  const firstEnabled = items.findIndex((o) => !o.disabled)
  const validityIndex = firstEnabled === -1 ? 0 : firstEnabled

  const toggle = (v: V, checked: boolean) => setValue(checked ? [...value, v] : value.filter((x) => x !== v))

  return (
    <InputBox {...boxProps} bare>
      {renderMain ? (
        renderMain(groupProps)
      ) : (
        <div
          className={cx('checkboxes', inline && 'inline')}
          role="group"
          aria-labelledby={field?.labelId}
          {...native}
          {...groupProps}
        >
          {items.map((o, i) => (
            <label key={i} className={cx('checkboxes_option', o.disabled && 'disabled')}>
              <input
                // The first enabled checkbox carries the group's validity.
                ref={i === validityIndex ? (el as Ref<HTMLInputElement>) : undefined}
                className="checkboxes_control"
                type="checkbox"
                name={name}
                value={domValue(o.value, i)}
                checked={value.includes(o.value)}
                disabled={disabled || o.disabled}
                aria-describedby={o.hint ? `${groupId}-hint-${i}` : undefined}
                onChange={(e) => toggle(o.value, e.target.checked)}
              />
              <span className="checkboxes_label">{o.label}</span>
              {o.hint && (
                <span id={`${groupId}-hint-${i}`} className="checkboxes_hint">
                  {o.hint}
                </span>
              )}
            </label>
          ))}
        </div>
      )}
    </InputBox>
  )
}
