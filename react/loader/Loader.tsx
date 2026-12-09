// A spinner: inline (in text or a Button), over its positioned parent
// (`block`), or over the page (`page`). A status named by the label.
import type { ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'

export type LoaderProps = ComponentPropsWithRef<'span'> & {
  // Visible text next to (or under) the spinner; also its accessible name.
  label?: string
  // Accessible name without a visible label.
  loadingLabel?: string
  size?: 'small' | 'medium' | 'large'
  block?: boolean
  page?: boolean
}

export function Loader({
  label,
  loadingLabel = 'Loading…',
  size = 'medium',
  block,
  page,
  className,
  ...props
}: LoaderProps) {
  return (
    <span
      className={cx(
        'loader',
        size === 'small' && 'small',
        size === 'large' && 'large',
        block && 'block',
        page && 'page',
        className,
      )}
      role="status"
      aria-label={label || loadingLabel}
      {...props}
    >
      <span className="loader_spinner" aria-hidden="true" />
      {label && <span className="loader_label">{label}</span>}
    </span>
  )
}
