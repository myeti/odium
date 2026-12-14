// One message of a Chat: a bubble, with its author's avatar and name, its
// time and a status. Yours (`own`) sit on the other side. `typing` shows
// the author writing.
import type { ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'
import { Avatar } from '../avatar/Avatar'
import { useChat } from '../chat/context'

export type ChatMessageProps = ComponentPropsWithRef<'div'> & {
  author?: string
  // Image URL; initials of the author otherwise. False: no avatar.
  avatar?: string | false
  // Shown as is ("10:42", "Yesterday"); `datetime` for machines.
  time?: string
  datetime?: string
  own?: boolean
  // The next message of the same author: no name, no avatar.
  continued?: boolean
  // Under the bubble: "Read", "Sending…", "Not sent — retry".
  status?: string
  error?: boolean
  typing?: boolean
  // Read instead of the dots; `{author}` is replaced.
  typingLabel?: string
}

export function ChatMessage({
  author,
  avatar,
  time,
  datetime,
  own,
  continued,
  status,
  error,
  typing,
  typingLabel = '{author} is typing…',
  className,
  children,
  ...props
}: ChatMessageProps) {
  // In a feed, yours show their author too, on the same side as the others.
  const { feed } = useChat()
  const named = !!author && (!own || feed)
  const showAvatar = named && avatar !== false
  const showMeta = !continued && (named || !!time)

  return (
    <div className={cx('chat-message', own && 'own', continued && 'continued', error && 'error', className)} {...props}>
      {showAvatar && (
        <span className="chat-message_avatar" aria-hidden="true">
          <Avatar name={author} src={avatar || undefined} size="small" />
        </span>
      )}
      <div className="chat-message_content">
        {showMeta && (
          <p className="chat-message_meta">
            {named && <span className="chat-message_author">{author}</span>}
            {time && (
              <time className="chat-message_time" dateTime={datetime}>
                {time}
              </time>
            )}
          </p>
        )}
        <div className="chat-message_bubble">
          {typing ? (
            <span className="chat-message_typing">
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span className="chat-message_typing-label">
                {typingLabel
                  .replace('{author}', author ?? '')
                  .replace(/\s+/g, ' ')
                  .trim()}
              </span>
            </span>
          ) : (
            children
          )}
        </div>
        {status && <p className="chat-message_status">{status}</p>}
      </div>
    </div>
  )
}
