import type { InputHTMLAttributes, ReactNode, Ref } from 'react'
import { Icon } from '../_internal/Icon'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'

type NativeProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'
>

export type NumberInputProps = ControlProps &
  NativeProps & {
    value?: number | null
    defaultValue?: number | null
    onChange?: (value: number | null) => void
    min?: number
    max?: number
    step?: number
    // Shows the −/+ buttons.
    stepper?: boolean
    decrementLabel?: string
    incrementLabel?: string
    // Replaces the native input; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

// Keeps the focus in the input when clicking a stepper button.
const keepFocus = (e: { preventDefault(): void }) => e.preventDefault()

export function NumberInput(props: NumberInputProps) {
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
    defaultValue = null,
    onChange,
    min,
    max,
    step = 1,
    stepper = true,
    decrementLabel = 'Decrease',
    incrementLabel = 'Increase',
    renderMain,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { el, boxProps, controlProps } = useControl(props, value, {
    suggest: { query: String(value ?? ''), pick: (v) => setValue(Number(v)) },
  })

  const atMin = value != null && min != null && value <= min
  const atMax = value != null && max != null && value >= max

  const stepBy = (direction: 1 | -1) => {
    const input = el.current as HTMLInputElement | null
    if (!input) return
    if (direction > 0) input.stepUp()
    else input.stepDown()
    setValue(Number.isNaN(input.valueAsNumber) ? null : input.valueAsNumber)
  }

  // Out of the tab order: keyboard users step with the arrow keys.
  const buttons = stepper && (
    <span className="number-input_stepper">
      <button
        className="input_button"
        type="button"
        tabIndex={-1}
        aria-label={decrementLabel}
        disabled={disabled || atMin}
        onMouseDown={keepFocus}
        onClick={() => stepBy(-1)}
      >
        <Icon name="minus" />
      </button>
      <button
        className="input_button"
        type="button"
        tabIndex={-1}
        aria-label={incrementLabel}
        disabled={disabled || atMax}
        onMouseDown={keepFocus}
        onClick={() => stepBy(1)}
      >
        <Icon name="plus" />
      </button>
    </span>
  )

  return (
    <InputBox {...boxProps} extra={buttons}>
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <input
          ref={el as Ref<HTMLInputElement>}
          className="input_control number-input_control"
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value ?? ''}
          onChange={(e) => setValue(e.target.value === '' ? null : e.target.valueAsNumber)}
          {...native}
          {...controlProps}
        />
      )}
    </InputBox>
  )
}
