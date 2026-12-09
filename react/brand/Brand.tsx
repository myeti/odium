import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'
import { Media } from '../_internal/Media'

export type BrandProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  title: string
  subtitle?: string
  // Image URL or node (e.g. an <svg>).
  logo?: ReactNode
}

export function Brand({ title, subtitle, logo, className, ...props }: BrandProps) {
  return (
    <div className={cx('brand', className)} {...props}>
      {logo && (
        <span className="brand_logo">
          <Media src={logo} />
        </span>
      )}
      <span className="brand_text">
        <span className="brand_title">{title}</span>
        {subtitle && <span className="brand_subtitle">{subtitle}</span>}
      </span>
    </div>
  )
}
