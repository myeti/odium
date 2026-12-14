import type { ComponentPropsWithRef, ReactNode, Ref } from 'react'
import { normalizeOptions, type Option } from '../../utils'
import { Icon } from '../_internal/Icon'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'select'>,
  keyof ControlProps | 'value' | 'defaultValue' | 'onChange' | 'multiple'
>

export type SelectInputProps<V extends string | number = string> = ControlProps &
  NativeProps & {
    options: Option<V>[]
    placeholder?: string
    value?: V | null
    defaultValue?: V | null
    onChange?: (value: V | null) => void
    // Replaces the chevron.
    arrow?: ReactNode
    // Replaces the native select; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function SelectInput<V extends string | number = string>(props: SelectInputProps<V>) {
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
    placeholder,
    value: valueProp,
    defaultValue = null,
    onChange,
    arrow = <Icon name="chevronDown" />,
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable<V | null>(valueProp, defaultValue, onChange)
  const { el, boxProps, controlProps } = useControl(props, value)
  const setEl = useMergedRef(el as Ref<HTMLSelectElement>, ref)

  const items = normalizeOptions(options)
  const index = value === null ? -1 : items.findIndex((o) => o.value === value)
  // Empty first option: the placeholder, or a blank while nothing is selected
  // (otherwise the browser would show the first option). Its "" value makes
  // native `required` work.
  const empty = placeholder !== undefined || index === -1

  return (
    <InputBox {...boxProps} extra={<span className="select-input_arrow">{arrow}</span>}>
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <select
          ref={setEl}
          className="input_control select-input_control"
          value={index === -1 ? '' : String(items[index].value)}
          // Option values are strings in the DOM: map back by position.
          onChange={(e) => {
            const i = e.target.selectedIndex - (empty ? 1 : 0)
            setValue(i < 0 ? null : items[i].value)
          }}
          {...native}
          {...controlProps}
        >
          {empty && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {items.map((option, i) => (
            <option key={i} value={String(option.value)} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </InputBox>
  )
}
