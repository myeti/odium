import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx, toneClasses, type ToneProps } from '../../utils'
import { Heading } from '../heading/Heading'

export type PanelProps = Omit<ComponentPropsWithRef<'section'>, 'title'> &
  ToneProps & {
    title?: string
    subtitle?: string
    // Header content on the inline-end (actions, toggles…).
    header?: ReactNode
    footer?: ReactNode
  }

export function Panel({
  title,
  subtitle,
  header,
  footer,
  main,
  danger,
  warn,
  success,
  invert,
  soft,
  plain,
  className,
  children,
  ...props
}: PanelProps) {
  return (
    <section
      className={cx('panel', ...toneClasses({ main, danger, warn, success, invert, soft, plain }), className)}
      {...props}
    >
      {(title || subtitle || header) && (
        <Heading className="panel_header" level={3} title={title} subtitle={subtitle} right={header} />
      )}
      <div className="panel_body">{children}</div>
      {footer && <footer className="panel_footer">{footer}</footer>}
    </section>
  )
}
