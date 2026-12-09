import type { InputHTMLAttributes, ReactNode, Ref } from 'react'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'

type NativeProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'checked' | 'defaultChecked' | 'onChange' | 'children'
>

export type SwitchInputProps = ControlProps &
  NativeProps & {
    label?: ReactNode
    // Label content, when richer than `label`.
    children?: ReactNode
    value?: boolean
    defaultValue?: boolean
    onChange?: (value: boolean) => void
    // Replaces the label and checkbox; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function SwitchInput(props: SwitchInputProps) {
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
    label,
    children,
    value: valueProp,
    defaultValue = false,
    onChange,
    renderMain,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { el, boxProps, controlProps } = useControl(props, value)

  const text = children ?? label

  return (
    <InputBox {...boxProps} bare>
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <label className="switch-input">
          <input
            ref={el as Ref<HTMLInputElement>}
            className="switch-input_control"
            type="checkbox"
            role="switch"
            checked={value}
            onChange={(e) => setValue(e.target.checked)}
            {...native}
            {...controlProps}
          />
          {text != null && text !== false && <span className="switch-input_label">{text}</span>}
        </label>
      )}
    </InputBox>
  )
}
