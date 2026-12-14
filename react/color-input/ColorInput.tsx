// A native color picker (drawn as a swatch) and a hex text input, kept in
// sync; optional preset swatches below. The text input is the control: it
// carries the id, the validity and the form value.
import { useRef, useState, type ComponentPropsWithRef, type ReactNode, type Ref } from 'react'
import { cx, toneClasses } from '../../utils'
import { normalizeHex, normalizeSwatches, swatchKeyIndex } from '../../utils/color-input'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

// A plain color (its own label) or an object.
export type ColorInputSwatch = string | { value: string; label?: string }

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange'
>

export type ColorInputProps = ControlProps &
  NativeProps & {
    // "#rrggbb", or "" when empty.
    value?: string
    defaultValue?: string
    onChange?: (value: string) => void
    swatches?: ColorInputSwatch[]
    pickerLabel?: string
    swatchesLabel?: string
    // Replaces the picker and text input; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

export function ColorInput(props: ColorInputProps) {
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
    swatches = [],
    pickerLabel = 'Pick a color',
    swatchesLabel = 'Preset colors',
    renderMain,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const { el, boxProps, controlProps } = useControl(props, value)
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)
  // The wrapper takes the user's class and style; the box keeps the tones.
  const { ref: boxRef, className: _className, style: _style, onBlur, onInvalidCapture, ...inputBoxProps } = boxProps
  const tones = toneClasses({ main, danger, warn, success, invert, soft, plain })

  // What's typed, kept as is while it is a valid color (or empty): no rewrite
  // under the caret. Normalized (or reverted) when committed.
  const [text, setText] = useState(value)
  // A new value from outside (not from typing) replaces the text, during
  // render rather than in an effect (no extra render).
  const [previous, setPrevious] = useState(value)
  if (previous !== value) {
    setPrevious(value)
    if ((normalizeHex(text) ?? '') !== value) setText(value)
  }

  const onInput = (next: string) => {
    setText(next)
    const hex = next.trim() === '' ? '' : normalizeHex(next)
    if (hex !== null && hex !== value) setValue(hex)
  }

  const items = normalizeSwatches(swatches)
  const checked = items.findIndex((s) => s.value === value)
  const swatchEls = useRef<(HTMLButtonElement | null)[]>([])

  return (
    <div className={cx('color-input', className)} style={style} onBlur={onBlur} onInvalidCapture={onInvalidCapture}>
      <InputBox ref={boxRef} {...inputBoxProps} className={cx(...tones, small && 'small')}>
        {renderMain ? (
          renderMain(controlProps)
        ) : (
          <>
            <input
              className="color-input_picker"
              type="color"
              value={value || '#000000'}
              aria-label={pickerLabel}
              disabled={disabled}
              onChange={(e) => setValue(normalizeHex(e.target.value) ?? value)}
            />
            <input
              ref={setEl}
              className="input_control color-input_control"
              type="text"
              value={text}
              maxLength={7}
              pattern="#?([0-9a-fA-F]{3}){1,2}"
              spellCheck={false}
              autoComplete="off"
              onChange={(e) => onInput(e.target.value)}
              {...native}
              {...controlProps}
              // Commit, as the native `change` event: on blur and Enter.
              onBlur={(e) => {
                setText(value)
                native.onBlur?.(e)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setText(value)
                native.onKeyDown?.(e)
              }}
            />
          </>
        )}
      </InputBox>
      {items.length > 0 && (
        // A radio group: one tab stop, arrow keys move and select.
        <div className="color-input_swatches" role="radiogroup" aria-label={swatchesLabel}>
          {items.map((swatch, i) => (
            <button
              key={swatch.value}
              ref={(node) => {
                swatchEls.current[i] = node
              }}
              className="color-input_swatch"
              type="button"
              role="radio"
              aria-checked={i === checked}
              aria-label={swatch.label}
              tabIndex={i === checked || (checked === -1 && i === 0) ? 0 : -1}
              disabled={disabled}
              style={{ backgroundColor: swatch.value }}
              onClick={() => setValue(swatch.value)}
              onKeyDown={(e) => {
                const next = swatchKeyIndex(e.key, e.currentTarget, i, items.length)
                if (next === null) return
                e.preventDefault()
                setValue(items[next].value)
                swatchEls.current[next]?.focus()
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
