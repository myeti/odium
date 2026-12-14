import { useLayoutEffect, type ComponentPropsWithRef, type CSSProperties, type ReactNode, type Ref } from 'react'
import { autosize } from '../../utils'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'textarea'>,
  keyof ControlProps | 'value' | 'defaultValue' | 'onChange' | 'rows'
>

export type TextInputProps = ControlProps &
  NativeProps & {
    value?: string
    defaultValue?: string
    onChange?: (value: string) => void
    // Minimum visible rows.
    rows?: number
    // Beyond this many rows, the textarea scrolls.
    maxRows?: number
    // Replaces the native textarea; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function TextInput(props: TextInputProps) {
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
    value: valueProp,
    defaultValue = '',
    onChange,
    rows = 3,
    maxRows,
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { el, boxProps, controlProps } = useControl(props, value)
  const setEl = useMergedRef(el as Ref<HTMLTextAreaElement>, ref)

  // Fallback for browsers without `field-sizing: content` (no-op elsewhere).
  useLayoutEffect(() => {
    if (el.current) autosize(el.current as HTMLTextAreaElement)
  }, [el, value])

  return (
    <InputBox {...boxProps}>
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <textarea
          ref={setEl}
          className="input_control text-input_control"
          style={{ '--od-text-input-rows': rows, '--od-text-input-max-rows': maxRows } as CSSProperties}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          {...native}
          {...controlProps}
        />
      )}
    </InputBox>
  )
}
