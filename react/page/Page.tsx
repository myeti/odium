import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '../../utils'

export type PageProps = ComponentPropsWithRef<'div'> & {
  header?: ReactNode
  // Side column on the inline-end side (e.g. a QuickMenu), from desktop up.
  aside?: ReactNode
  footer?: ReactNode
}

export function Page({ header, aside, footer, children, className, ...props }: PageProps) {
  return (
    <div className={cx('page', className)} {...props}>
      {header && <div className="page_header">{header}</div>}
      {/* With an aside, the body and the aside share a row. */}
      {aside ? (
        <div className="page_content">
          <main className="page_body">{children}</main>
          <aside className="page_aside">{aside}</aside>
        </div>
      ) : (
        <main className="page_body">{children}</main>
      )}
      {footer && <footer className="page_footer">{footer}</footer>}
    </div>
  )
}
