// The bar under a Chat: a text field growing with its content, your tools
// (attach…), the send button. Enter sends, Shift+Enter is a new line; the
// text is trimmed, sent with `onSend`, then cleared.
import {
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type ReactNode,
  type SubmitEvent,
} from 'react'
import { autosize, cx, isSendKey } from '../../utils'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'

export type ChatComposerProps = Omit<ComponentPropsWithRef<'form'>, 'onChange'> & {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onSend?: (text: string) => void
  placeholder?: string
  // Accessible name of the field.
  label?: string
  sendLabel?: string
  disabled?: boolean
  // Buttons before the field (attach, emoji…).
  tools?: ReactNode
}

export function ChatComposer({
  value: valueProp,
  defaultValue = '',
  onChange,
  onSend,
  placeholder = 'Write a message…',
  label = 'Message',
  sendLabel = 'Send',
  disabled,
  tools,
  className,
  onSubmit: onSubmitProp,
  ...props
}: ChatComposerProps) {
  const [text, setText] = useControllable(valueProp, defaultValue, onChange)
  const input = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    if (input.current) autosize(input.current)
  }, [text])

  const send = () => {
    const value = text.trim()
    if (!value || disabled) return
    onSend?.(value)
    setText('')
    input.current?.focus()
  }

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    onSubmitProp?.(event)
    if (event.defaultPrevented) return
    event.preventDefault()
    send()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!isSendKey(event.nativeEvent)) return
    event.preventDefault()
    send()
  }

  return (
    <form className={cx('chat-composer', disabled && 'disabled', className)} {...props} onSubmit={onSubmit}>
      {tools && <div className="chat-composer_tools">{tools}</div>}
      <textarea
        ref={input}
        className="chat-composer_input"
        rows={1}
        value={text}
        placeholder={placeholder}
        aria-label={label}
        disabled={disabled}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={onKeyDown}
      />
      <button
        className="button main plain small chat-composer_send"
        type="submit"
        aria-label={sendLabel}
        disabled={disabled || !text.trim() || undefined}
      >
        <span className="button_icon">
          <Icon name="send" />
        </span>
      </button>
    </form>
  )
}
