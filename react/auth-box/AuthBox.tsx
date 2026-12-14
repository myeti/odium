// The frame of an authentication step — sign in, sign up, a magic link, a
// new password: the brand, a title (the page's heading) and a subtitle,
// centered; the content is yours (a native form, Fields, Buttons, a
// Divider, an Announcement…).
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils'

export type AuthBoxProps = Omit<ComponentPropsWithRef<'section'>, 'title'> & {
  title: string
  subtitle?: ReactNode
  // Heading level of the title: 1 on a dedicated page.
  level?: 1 | 2 | 3 | 4 | 5 | 6
  brand?: ReactNode
}

export function AuthBox({ title, subtitle, level = 1, brand, className, children, ...props }: AuthBoxProps) {
  const titleId = useId()
  const Title = `h${level}` as const

  return (
    <section className={cx('auth-box', className)} aria-labelledby={titleId} {...props}>
      {brand && <div className="auth-box_brand">{brand}</div>}
      <header className="auth-box_header">
        {/* Focusable: move the focus here when the step changes, so it's announced. */}
        <Title id={titleId} className="auth-box_title" tabIndex={-1}>
          {title}
        </Title>
        {subtitle && <p className="auth-box_subtitle">{subtitle}</p>}
      </header>
      {children != null && children !== false && <div className="auth-box_body">{children}</div>}
    </section>
  )
}
