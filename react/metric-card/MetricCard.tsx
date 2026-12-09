import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react'
import { clamp, cx, toneClasses, type ToneProps } from '../../utils'
import { Media } from '../_internal/Media'

export type MetricCardProps = Omit<ComponentPropsWithRef<'div'>, 'children'> &
  ToneProps & {
    label: string
    value: string | number
    // Shown muted after the value: "/ 11", "/ 7.6 GB".
    total?: string | number
    caption?: string
    // Image URL or node (e.g. an icon component).
    icon?: ReactNode
    // 0–100: a thin progress bar.
    progress?: number | null
    // Technical look: small label, large monospaced value, short accent bar.
    display?: boolean
  }

export function MetricCard({
  label,
  value,
  total,
  caption,
  icon,
  progress,
  display,
  main,
  danger,
  warn,
  success,
  invert,
  soft,
  plain,
  className,
  ...props
}: MetricCardProps) {
  const share = progress == null ? null : clamp(progress, 0, 100)

  return (
    <div
      className={cx(
        'metric-card',
        ...toneClasses({ main, danger, warn, success, invert, soft, plain }),
        display && 'display',
        className,
      )}
      {...props}
    >
      <div className="metric-card_header">
        {icon && (
          <span className="metric-card_icon">
            <Media src={icon} />
          </span>
        )}
        <span className="metric-card_label">{label}</span>
      </div>
      <div className="metric-card_value">
        <span className="metric-card_number">{value}</span>
        {total != null && <span className="metric-card_total">/ {total}</span>}
      </div>
      {share != null && (
        <div
          className="metric-card_bar"
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={share}
          style={{ '--od-metric-card-progress': `${share}%` } as CSSProperties}
        >
          <span className="metric-card_fill" />
        </div>
      )}
      {caption && <p className="metric-card_caption">{caption}</p>}
    </div>
  )
}
