// The frame of an authentication step: the brand, a title (the page's
// heading), a message, the form and a footer. LoginBox, RegisterBox and
// MagicLinkBox are built on it; use it for other steps (a new password, a
// second factor…).
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils'
import { Announcement } from '../announcement/Announcement'
import { Media } from '../_internal/Media'

export type AuthBoxProps = Omit<ComponentPropsWithRef<'section'>, 'title'> & {
  title: string
  subtitle?: ReactNode
  // Image URL or node, in a soft circle above the title.
  icon?: ReactNode
  // Heading level of the title: 1 on a dedicated page.
  level?: 1 | 2 | 3 | 4 | 5 | 6
  // What went wrong (an alert), or a message to read first (a status).
  error?: string
  notice?: string
  brand?: ReactNode
  footer?: ReactNode
}

export function AuthBox({
  title,
  subtitle,
  icon,
  level = 1,
  error,
  notice,
  brand,
  footer,
  className,
  children,
  ...props
}: AuthBoxProps) {
  const titleId = useId()
  const Title = `h${level}` as const

  return (
    <section className={cx('auth-box', className)} aria-labelledby={titleId} {...props}>
      {brand && <div className="auth-box_brand">{brand}</div>}
      <header className="auth-box_header">
        {icon && (
          <span className="auth-box_icon">
            <Media src={icon} />
          </span>
        )}
        {/* Focusable: a box moves the focus here when its step changes. */}
        <Title id={titleId} className="auth-box_title" tabIndex={-1}>
          {title}
        </Title>
        {subtitle && <p className="auth-box_subtitle">{subtitle}</p>}
      </header>
      {error ? (
        <Announcement className="auth-box_message" danger soft urgent>
          {error}
        </Announcement>
      ) : (
        notice && (
          <Announcement className="auth-box_message" main soft>
            {notice}
          </Announcement>
        )
      )}
      <div className="auth-box_body">{children}</div>
      {footer && <footer className="auth-box_footer">{footer}</footer>}
    </section>
  )
}
