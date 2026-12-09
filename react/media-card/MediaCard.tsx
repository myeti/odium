// With `to`, the title is a link stretched over the whole card; the footer
// actions stay clickable above it.
import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
import { cx } from '../../utils'
import { Link } from '../_internal/Link'
import { useMainMenu } from '../main-menu/context'

export type MediaCardProps = Omit<ComponentPropsWithRef<'article'>, 'title'> & {
  title: string
  text?: string
  // Image URL.
  image?: string
  // Decorative by default.
  imageAlt?: string
  // Replaces the image (video, chart…).
  media?: ReactNode
  footer?: ReactNode
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
}

export function MediaCard({
  title,
  text,
  image,
  imageAlt = '',
  media,
  footer,
  to,
  linkAs,
  className,
  children,
  ...props
}: MediaCardProps) {
  const menu = useMainMenu()

  return (
    <article className={cx('media-card', className)} {...props}>
      {(image || media) && <div className="media-card_media">{media ?? <img src={image} alt={imageAlt} />}</div>}
      <div className="media-card_body">
        <h3 className="media-card_title">
          {to ? (
            <Link to={to} as={linkAs ?? menu.linkAs} className="media-card_link">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        {text && <p className="media-card_text">{text}</p>}
        {children}
      </div>
      {footer && <footer className="media-card_footer">{footer}</footer>}
    </article>
  )
}
