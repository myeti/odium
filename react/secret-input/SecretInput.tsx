import { useState, type ComponentPropsWithRef, type ReactNode, type Ref } from 'react'
import { Icon } from '../_internal/Icon'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange'
>

export type SecretInputProps = ControlProps &
  NativeProps & {
    value?: string
    defaultValue?: string
    onChange?: (value: string) => void
    // Fixed label of the reveal toggle; its state is conveyed by aria-pressed.
    revealLabel?: string
    // Replaces the native input; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function SecretInput(props: SecretInputProps) {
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
    revealLabel = 'Show password',
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const [revealed, setRevealed] = useState(false)
  const { el, boxProps, controlProps } = useControl(props, value)
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)

  const toggle = (
    <button
      className="input_button"
      type="button"
      aria-pressed={revealed}
      aria-label={revealLabel}
      disabled={disabled}
      onClick={() => setRevealed(!revealed)}
    >
      <Icon name={revealed ? 'eyeOff' : 'eye'} />
    </button>
  )

  return (
    <InputBox {...boxProps} extra={toggle}>
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <input
          ref={setEl}
          className="input_control secret-input_control"
          type={revealed ? 'text' : 'password'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          {...native}
          {...controlProps}
        />
      )}
    </InputBox>
  )
}
