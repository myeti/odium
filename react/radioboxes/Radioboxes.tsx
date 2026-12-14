import type { ComponentPropsWithRef, ReactNode, Ref } from 'react'
import { cx, normalizeOptions } from '../../utils'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'

// A plain value (used as its own label) or an object.
export type RadioboxesOption<V = string> = V | { label: string; value: V; hint?: string; disabled?: boolean }

type NativeProps = Omit<ComponentPropsWithRef<'div'>, keyof ControlProps | 'defaultValue' | 'onChange'>

export type RadioboxesProps<V = string> = ControlProps &
  NativeProps & {
    options: readonly RadioboxesOption<V>[]
    // Horizontal, wrapping layout.
    inline?: boolean
    // Native radio group name. Default: the control id.
    name?: string
    value?: V | null
    defaultValue?: V | null
    onChange?: (value: V | null) => void
    // Replaces the group; receives the props to spread on your container.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

// Values that aren't strings or numbers are submitted as their index.
const domValue = (v: unknown, i: number) => (typeof v === 'string' || typeof v === 'number' ? String(v) : String(i))

export function Radioboxes<V = string>(props: RadioboxesProps<V>) {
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
    defaultValue = null,
    onChange,
    renderMain,
    ...native
  } = props
  const [value, setValue] = useControllable<V | null>(valueProp, defaultValue, onChange)
  const { field, id: groupId, el, boxProps, controlProps } = useControl(props, value, { group: true })

  // `id` and ARIA go on the group; `disabled` and the native `required` on
  // each radio.
  const { disabled: _disabled, required: _required, ...groupProps } = controlProps
  const items = normalizeOptions(options)
  const firstEnabled = items.findIndex((o) => !o.disabled)
  const validityIndex = firstEnabled === -1 ? 0 : firstEnabled

  return (
    <InputBox {...boxProps} bare>
      {renderMain ? (
        renderMain(groupProps)
      ) : (
        <div
          className={cx('radioboxes', inline && 'inline')}
          role="radiogroup"
          aria-labelledby={field?.labelId}
          {...native}
          {...groupProps}
          aria-required={required || undefined}
        >
          {items.map((o, i) => (
            <label key={i} className={cx('radioboxes_option', o.disabled && 'disabled')}>
              <input
                // The first enabled radio carries the group's validity.
                ref={i === validityIndex ? (el as Ref<HTMLInputElement>) : undefined}
                className="radioboxes_control"
                type="radio"
                name={name ?? groupId}
                value={domValue(o.value, i)}
                checked={value === o.value}
                required={required}
                disabled={disabled || o.disabled}
                aria-describedby={o.hint ? `${groupId}-hint-${i}` : undefined}
                onChange={() => setValue(o.value)}
              />
              <span className="radioboxes_label">{o.label}</span>
              {o.hint && (
                <span id={`${groupId}-hint-${i}`} className="radioboxes_hint">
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
