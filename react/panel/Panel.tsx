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
    // Corner brackets, like a display's frame (in the tone, or muted).
    framed?: boolean
    // Takes the remaining height of a column (a screen page, a filled Grid
    // cell); its body becomes a column too.
    fill?: boolean
    // The body scrolls; the header and the footer stay.
    scroll?: boolean
    // The body has no padding: its content (a List, a Table) reaches the
    // panel's edges.
    fit?: boolean
  }

export function Panel({
  title,
  subtitle,
  header,
  footer,
  framed,
  fill,
  scroll,
  fit,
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
      className={cx(
        'panel',
        ...toneClasses({ main, danger, warn, success, invert, soft, plain }),
        framed && 'framed',
        fill && 'fill',
        scroll && 'scroll',
        fit && 'fit',
        className,
      )}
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
