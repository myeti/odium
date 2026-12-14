// A conversation window: a header, a log of messages that follows the
// newest one (unless the reader scrolled up), the composer. Embedded in its
// container, or floating (`pip`) at the corner of the screen. Messages are
// bubbles, or a `feed` for conversations between many (Slack, Teams).
import { useEffect, useMemo, useRef, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from 'react'
import { cx, followBottom } from '../../utils'
import { ChatContext } from './context'

export type ChatProps = Omit<ComponentPropsWithRef<'section'>, 'title'> & {
  title: string
  subtitle?: string
  // Floats at the inline-end bottom corner, above the page.
  pip?: boolean
  // Embedded: its height, any CSS length (default: its container's).
  height?: string
  // Takes the remaining height of a column (a screen Page, a filled Panel).
  fill?: boolean
  // Messages as a feed: all on the start side, each with its author and
  // avatar, no bubbles — for conversations between many (Slack, Teams).
  feed?: boolean
  // Accessible name of the log of messages.
  label?: string
  // Before the title (an avatar, an icon).
  left?: ReactNode
  // Header buttons (minimize, close…).
  actions?: ReactNode
  composer?: ReactNode
}

export function Chat({
  title,
  subtitle,
  pip,
  height,
  fill,
  feed = false,
  label = 'Messages',
  left,
  actions,
  composer,
  className,
  style,
  children,
  ...props
}: ChatProps) {
  const log = useRef<HTMLDivElement>(null)
  const context = useMemo(() => ({ feed }), [feed])
  useEffect(() => (log.current ? followBottom(log.current) : undefined), [])

  return (
    <section
      className={cx('chat', pip && 'pip', fill && 'fill', feed && 'feed', className)}
      style={height ? ({ '--od-chat-height': height, ...style } as CSSProperties) : style}
      aria-label={title}
      {...props}
    >
      <header className="chat_header">
        {left}
        <div className="chat_heading">
          <h2 className="chat_title">{title}</h2>
          {subtitle && <p className="chat_subtitle">{subtitle}</p>}
        </div>
        {actions && <div className="chat_actions">{actions}</div>}
      </header>
      {/* A log: new messages are announced politely; focusable to scroll. */}
      <div ref={log} className="chat_messages" role="log" aria-label={label} tabIndex={0}>
        <ChatContext value={context}>{children}</ChatContext>
      </div>
      {composer && <div className="chat_composer">{composer}</div>}
    </section>
  )
}
