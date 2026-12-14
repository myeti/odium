import type { ComponentPropsWithRef, KeyboardEvent, ReactNode, Ref } from 'react'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange'
>

export type StringInputProps = ControlProps &
  NativeProps & {
    type?: 'text' | 'email' | 'url' | 'tel' | 'search'
    value?: string
    defaultValue?: string
    onChange?: (value: string) => void
    // Replaces the native input; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function StringInput(props: StringInputProps) {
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
    type = 'text',
    value: valueProp,
    defaultValue = '',
    onChange,
    onKeyDown: userKeyDown,
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { el, boxProps, controlProps } = useControl(props, value, { suggest: { query: value, pick: setValue } })
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)
  const onKeyDown =
    userKeyDown || controlProps.onKeyDown
      ? (event: KeyboardEvent<HTMLInputElement>) => {
          userKeyDown?.(event)
          if (!event.defaultPrevented) controlProps.onKeyDown?.(event)
        }
      : undefined

  return (
    <InputBox {...boxProps}>
      {renderMain ? (
        renderMain({ ...controlProps, onKeyDown })
      ) : (
        <input
          ref={setEl}
          className="input_control"
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          {...native}
          {...controlProps}
          onKeyDown={onKeyDown}
        />
      )}
    </InputBox>
  )
}
