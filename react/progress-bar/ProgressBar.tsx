// A progressbar, named by its visible label (or an `aria-label`).
// Indeterminate without a value.
import { useId, type ComponentPropsWithRef } from 'react'
import { clamp, cx } from '../../utils'
import { formatPercent, progress } from '../../utils/progress'

export type ProgressBarProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  // From 0 to `max`; null (or none) for indeterminate.
  value?: number | null
  max?: number
  label?: string
  // Shows the value, as a percentage (or `valueText`).
  showValue?: boolean
  // Replaces the percentage, shown and announced (e.g. "3 of 8 files").
  valueText?: string
  // Style.
  main?: boolean
  success?: boolean
  warn?: boolean
  danger?: boolean
  // Size.
  small?: boolean
}

export function ProgressBar({
  value = null,
  max = 100,
  label,
  showValue,
  valueText,
  main,
  success,
  warn,
  danger,
  small,
  className,
  ...props
}: ProgressBarProps) {
  const id = useId()
  const share = progress(value, max)
  const text = valueText ?? (share == null ? undefined : formatPercent(share))

  return (
    <div
      className={cx(
        'progress-bar',
        main && 'main',
        success && 'success',
        warn && 'warn',
        danger && 'danger',
        small && 'small',
        share == null && 'indeterminate',
        className,
      )}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={share == null ? undefined : clamp(value!, 0, max)}
      aria-valuetext={text}
      aria-labelledby={label ? id : undefined}
      {...props}
    >
      {(label || (showValue && text)) && (
        <div className="progress-bar_header">
          {label && (
            <span id={id} className="progress-bar_label">
              {label}
            </span>
          )}
          {showValue && text && <span className="progress-bar_value">{text}</span>}
        </div>
      )}
      <div className="progress-bar_track">
        <div className="progress-bar_fill" style={share == null ? undefined : { inlineSize: `${share}%` }} />
      </div>
    </div>
  )
}
