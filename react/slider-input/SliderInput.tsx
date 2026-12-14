import type { ComponentPropsWithRef, CSSProperties, ReactNode, Ref } from 'react'
import { clamp, percent } from '../../utils'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'min' | 'max' | 'step' | 'value' | 'defaultValue' | 'onChange'
>

export type SliderInputProps = ControlProps &
  NativeProps & {
    min?: number
    max?: number
    step?: number
    showValue?: boolean
    value?: number
    defaultValue?: number
    onChange?: (value: number) => void
    // Replaces the slider; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function SliderInput(props: SliderInputProps) {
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
    min = 0,
    max = 100,
    step = 1,
    showValue = true,
    value: valueProp,
    defaultValue = min,
    onChange,
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const current = clamp(value, min, max)
  const { id: controlId, el, boxProps, controlProps } = useControl(props, current)
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)

  return (
    <InputBox
      {...boxProps}
      bare
      extra={
        showValue && (
          <output className="slider-input_value" htmlFor={controlId}>
            {current}
          </output>
        )
      }
    >
      {renderMain ? (
        renderMain(controlProps)
      ) : (
        <div
          className="slider-input"
          style={{ '--od-slider-input-fill': `${percent(current, min, max)}%` } as CSSProperties}
        >
          <div className="slider-input_track">
            <div className="slider-input_fill" />
          </div>
          <input
            ref={setEl}
            className="slider-input_control"
            type="range"
            min={min}
            max={max}
            step={step}
            value={current}
            onChange={(e) => setValue(Number(e.target.value))}
            {...native}
            {...controlProps}
          />
        </div>
      )}
    </InputBox>
  )
}
