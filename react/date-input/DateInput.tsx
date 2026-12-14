import type { ComponentPropsWithRef, ReactNode, Ref } from 'react'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'
>

export type DateInputProps = ControlProps &
  NativeProps & {
    type?: 'date' | 'time' | 'datetime-local' | 'month' | 'week'
    // Native format: "2026-12-08", "14:30", "2026-12-08T14:30", "2026-12", "2026-W50".
    value?: string
    defaultValue?: string
    onChange?: (value: string) => void
    min?: string
    max?: string
    // Replaces the native input; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function DateInput(props: DateInputProps) {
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
    type = 'date',
    value: valueProp,
    defaultValue = '',
    onChange,
    min,
    max,
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { el, boxProps, controlProps } = useControl(props, value)
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)

  return (
    <InputBox {...boxProps}>
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <input
          ref={setEl}
          className="input_control date-input_control"
          type={type}
          min={min}
          max={max}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          {...native}
          {...controlProps}
        />
      )}
    </InputBox>
  )
}
