import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx, toneClasses, type ToneProps } from '../../utils'

export type HeadingProps = Omit<ComponentPropsWithRef<'div'>, 'title' | 'children'> &
  ToneProps & {
    title?: string
    subtitle?: string
    // Heading level of the title (h1–h6); also sets its size.
    level?: 1 | 2 | 3 | 4 | 5 | 6
    // Id of the title element, e.g. for an `aria-labelledby` elsewhere.
    titleId?: string
    // No room of its own around it (in a Stack…).
    flush?: boolean
    left?: ReactNode
    center?: ReactNode
    right?: ReactNode
  }

export function Heading({
  title,
  subtitle,
  level = 2,
  titleId,
  flush,
  left,
  center,
  right,
  main,
  danger,
  warn,
  success,
  invert,
  soft,
  plain,
  className,
  ...props
}: HeadingProps) {
  const Title = `h${level}` as const

  return (
    <div
      className={cx(
        'heading',
        ...toneClasses({ main, danger, warn, success, invert, soft, plain }),
        flush && 'flush',
        className,
      )}
      {...props}
    >
      <div className="heading_left">
        {left}
        {(title || subtitle) && (
          <div className="heading_text">
            {title && (
              <Title id={titleId} className="heading_title">
                {title}
              </Title>
            )}
            {subtitle && <p className="heading_subtitle">{subtitle}</p>}
          </div>
        )}
      </div>
      {center && <div className="heading_center">{center}</div>}
      {right && <div className="heading_right">{right}</div>}
    </div>
  )
}
