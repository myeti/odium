import type { ComponentPropsWithRef } from 'react'
import { cx, toneClasses, type ToneProps } from '../../utils'

export type QuoteProps = ComponentPropsWithRef<'figure'> &
  ToneProps & {
    author?: string
    // The work quoted (a title), shown in <cite>.
    source?: string
    // URL of the source, for the <blockquote cite> attribute.
    cite?: string
  }

export function Quote({
  author,
  source,
  cite,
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
}: QuoteProps) {
  return (
    <figure
      className={cx('quote', ...toneClasses({ main, danger, warn, success, invert, soft, plain }), className)}
      {...props}
    >
      <blockquote className="quote_text" cite={cite}>
        {children}
      </blockquote>
      {(author || source) && (
        <figcaption className="quote_caption">
          {author && <span className="quote_author">{author}</span>}
          {author && source && ', '}
          {source && <cite className="quote_source">{source}</cite>}
        </figcaption>
      )}
    </figure>
  )
}
