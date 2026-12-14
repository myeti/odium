import {
  useMemo,
  type ChangeEvent,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactNode,
  type Ref,
} from 'react'
import { clamp, cx, percent } from '../../utils'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'

type NativeProps = Omit<ComponentPropsWithRef<'div'>, keyof ControlProps | 'defaultValue' | 'onChange'>

export type RangeInputProps = ControlProps &
  NativeProps & {
    min?: number
    max?: number
    step?: number
    showValue?: boolean
    name?: string
    fromLabel?: string
    toLabel?: string
    value?: [number, number]
    defaultValue?: [number, number]
    onChange?: (value: [number, number]) => void
    // Replaces the group; receives the props to spread on your container.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function RangeInput(props: RangeInputProps) {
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
    name,
    fromLabel = 'Minimum',
    toLabel = 'Maximum',
    value: valueProp,
    defaultValue = [min, max],
    onChange,
    renderMain,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  // Memoized: a new array would re-run the validation on every render.
  const current = useMemo<[number, number]>(() => {
    const a = clamp(value[0], min, max)
    return [a, clamp(value[1], a, max)]
    // By content: the array itself may be new on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value[0], value[1], min, max])
  const { field, id: controlId, el, boxProps, controlProps } = useControl(props, current, { group: true })
  const from = percent(current[0], min, max)
  const to = percent(current[1], min, max)

  // `id` and ARIA go on the group; `disabled` and `name` on both inputs.
  const { disabled: _disabled, required: _required, ...groupProps } = controlProps

  // Keeps `from <= to` by clamping the moved thumb.
  const onInput = (event: ChangeEvent<HTMLInputElement>, index: 0 | 1) => {
    const [a, b] = current
    const input = Number(event.target.value)
    setValue(index === 0 ? [Math.min(input, b), b] : [a, Math.max(input, a)])
  }

  const inputProps = { className: 'range-input_control', type: 'range', name, min, max, step, disabled }

  return (
    <InputBox
      {...boxProps}
      bare
      extra={
        showValue && (
          <output className="range-input_value" htmlFor={`${controlId}-from ${controlId}-to`}>
            {current[0]} – {current[1]}
          </output>
        )
      }
    >
      {renderMain ? (
        renderMain(groupProps)
      ) : (
        <div
          className="range-input"
          role="group"
          aria-labelledby={field?.labelId}
          style={{ '--od-range-input-from': `${from}%`, '--od-range-input-to': `${to}%` } as CSSProperties}
          {...native}
          {...groupProps}
        >
          <div className="range-input_track">
            <div className="range-input_fill" />
          </div>
          <input
            id={`${controlId}-from`}
            ref={el as Ref<HTMLInputElement>}
            {...inputProps}
            className={cx(inputProps.className, from > 50 && 'front')}
            value={current[0]}
            aria-label={fromLabel}
            onChange={(e) => onInput(e, 0)}
          />
          <input
            id={`${controlId}-to`}
            {...inputProps}
            value={current[1]}
            aria-label={toLabel}
            onChange={(e) => onInput(e, 1)}
          />
        </div>
      )}
    </InputBox>
  )
}
