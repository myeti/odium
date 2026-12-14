import { useEffect, type ComponentPropsWithRef, type ReactNode, type Ref } from 'react'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'checked' | 'defaultChecked' | 'onChange' | 'children'
>

export type CheckboxInputProps = ControlProps &
  NativeProps & {
    label?: ReactNode
    // Label content, when richer than `label`.
    children?: ReactNode
    // Mixed state (e.g. a "select all" checkbox); cleared by the browser on click.
    indeterminate?: boolean
    value?: boolean
    defaultValue?: boolean
    onChange?: (value: boolean) => void
    // Replaces the label and checkbox; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function CheckboxInput(props: CheckboxInputProps) {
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
    indeterminate,
    value: valueProp,
    defaultValue = false,
    onChange,
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { el, boxProps, controlProps } = useControl(props, value)
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)

  useEffect(() => {
    // The native element's own state: a ref is made to be written in effects.
    // eslint-disable-next-line react-hooks/immutability
    if (el.current instanceof HTMLInputElement) el.current.indeterminate = !!indeterminate
  }, [el, indeterminate])

  const text = children ?? label

  return (
    <InputBox {...boxProps} bare>
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <label className="checkbox-input">
          <input
            ref={setEl}
            className="checkbox-input_control"
            type="checkbox"
            checked={value}
            onChange={(e) => setValue(e.target.checked)}
            {...native}
            {...controlProps}
          />
          {text != null && text !== false && <span className="checkbox-input_label">{text}</span>}
        </label>
      )}
    </InputBox>
  )
}
