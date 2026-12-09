import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'
import { deltaText, sparkline, sparklineHeight, trendOf } from '../../utils/stat-card'
import { Icon } from '../_internal/Icon'
import { Media } from '../_internal/Media'

export type StatCardProps = ComponentPropsWithRef<'div'> & {
  label: string
  value: ReactNode
  // A number is a percentage (12.5 → "+12.5%"); a text is shown as is, its
  // leading sign giving the direction.
  delta?: number | string
  // Overrides the direction read from `delta`.
  direction?: 'up' | 'down' | 'flat'
  // Down is good (costs, churn, response time…).
  invertTrend?: boolean
  // Text after the delta, e.g. "vs last month".
  caption?: string
  // Sparkline values.
  trend?: number[]
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  // Style.
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  invert?: boolean
}

export function StatCard({
  label,
  value,
  delta,
  direction: directionProp,
  invertTrend,
  caption,
  trend,
  icon,
  main,
  danger,
  warn,
  success,
  invert,
  className,
  children,
  ...props
}: StatCardProps) {
  const direction = directionProp ?? trendOf(delta)
  const deltaTone =
    !direction || direction === 'flat' ? undefined : (direction === 'up') !== !!invertTrend ? 'success' : 'danger'
  const arrow = direction === 'up' ? 'sortUp' : direction === 'down' ? 'sortDown' : 'minus'
  const points = trend ? sparkline(trend) : null

  return (
    <div
      className={cx(
        'stat-card',
        main && 'main',
        danger && 'danger',
        warn && 'warn',
        success && 'success',
        invert && 'invert',
        className,
      )}
      {...props}
    >
      <div className="stat-card_header">
        <p className="stat-card_label">{label}</p>
        {icon && (
          <span className="stat-card_icon">
            <Media src={icon} />
          </span>
        )}
      </div>
      <div className="stat-card_body">
        <div className="stat-card_figures">
          <p className="stat-card_value">{value}</p>
          {(delta !== undefined || caption) && (
            <p className="stat-card_footer">
              {delta !== undefined && (
                <span className={cx('stat-card_delta', deltaTone)}>
                  <Icon name={arrow} />
                  {deltaText(delta)}
                </span>
              )}
              {caption && <span className="stat-card_caption">{caption}</span>}
            </p>
          )}
        </div>
        {points && (
          <svg
            className="stat-card_sparkline"
            viewBox={`0 0 100 ${sparklineHeight}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <polygon className="stat-card_area" points={points.area} />
            <polyline className="stat-card_line" points={points.line} />
          </svg>
        )}
      </div>
      {children}
    </div>
  )
}
