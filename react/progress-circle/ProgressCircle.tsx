// A circular progressbar, named with `aria-label` / `aria-labelledby`.
// Indeterminate without a value. `children` replaces the value text.
import type { ComponentPropsWithRef } from 'react'
import { clamp, cx } from '../../utils'
import { formatPercent, progress } from '../../utils/progress'

export type ProgressCircleProps = ComponentPropsWithRef<'div'> & {
  // From 0 to `max`; null (or none) for indeterminate.
  value?: number | null
  max?: number
  // Replaces the percentage, shown and announced.
  valueText?: string
  size?: 'small' | 'medium' | 'large'
  // Style.
  main?: boolean
  success?: boolean
  warn?: boolean
  danger?: boolean
}

export function ProgressCircle({
  value = null,
  max = 100,
  valueText,
  size = 'medium',
  main,
  success,
  warn,
  danger,
  className,
  children,
  ...props
}: ProgressCircleProps) {
  const share = progress(value, max)
  const text = valueText ?? (share == null ? undefined : formatPercent(share))
  const content = children ?? text

  return (
    <div
      className={cx(
        'progress-circle',
        main && 'main',
        success && 'success',
        warn && 'warn',
        danger && 'danger',
        size === 'small' && 'small',
        size === 'large' && 'large',
        share == null && 'indeterminate',
        className,
      )}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={share == null ? undefined : clamp(value!, 0, max)}
      aria-valuetext={text}
      {...props}
    >
      <svg className="progress-circle_svg" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
        <circle className="progress-circle_track" cx="18" cy="18" r="16" />
        <circle
          className="progress-circle_arc"
          cx="18"
          cy="18"
          r="16"
          pathLength={100}
          style={share == null ? undefined : { strokeDashoffset: 100 - share }}
        />
      </svg>
      {content != null && content !== false && content !== '' && (
        <span className="progress-circle_value">{content}</span>
      )}
    </div>
  )
}
