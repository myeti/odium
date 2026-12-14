import {
  useState,
  type ClipboardEvent,
  type ComponentPropsWithRef,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { cx } from '../../utils'
import { Icon } from '../_internal/Icon'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange' | 'name'
>

export type TagsInputProps = ControlProps &
  NativeProps & {
    value?: string[]
    defaultValue?: string[]
    onChange?: (value: string[]) => void
    // Submitted as one hidden input per tag.
    name?: string
    // Keys adding the draft as a tag.
    separators?: string[]
    removeLabel?: string
    // Replaces the draft input; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

const noTags: string[] = []
const defaultSeparators = ['Enter', ',']

export function TagsInput(props: TagsInputProps) {
  const {
    id: _id,
    schema,
    icon,
    left,
    right,
    required,
    disabled,
    requiredMessage,
    small,
    className,
    style,
    main,
    danger,
    warn,
    success,
    invert,
    soft,
    plain,
    value: valueProp,
    defaultValue = noTags,
    onChange,
    name,
    separators = defaultSeparators,
    removeLabel = 'Remove',
    renderMain,
    onKeyDown: userKeyDown,
    onPaste: userPaste,
    onBlur: userBlur,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable(valueProp, defaultValue, onChange)
  const [draft, setDraft] = useState('')

  // Adds the trimmed, non-empty, not yet present texts, and empties the draft.
  const addTags = (texts: string[]) => {
    const next = [...value]
    for (const text of texts) {
      const tag = text.trim()
      if (tag && !next.includes(tag)) next.push(tag)
    }
    setDraft('')
    if (next.length !== value.length) setValue(next)
  }
  const addTag = (text: string) => addTags([text])

  const { el, boxProps, controlProps } = useControl(props, value, {
    customRequired: true,
    suggest: { query: draft, pick: addTag, exclude: value },
  })
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)

  const removeTag = (index: number) => {
    setValue(value.filter((_, i) => i !== index))
    // The remove button disappears: keep the focus in the control.
    el.current?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // Suggestions first: Enter on an active option picks it (and is prevented).
    controlProps.onKeyDown?.(event)
    userKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    if (separators.includes(event.key)) {
      // Enter on an empty draft still submits the form.
      if (event.key === 'Enter' && !draft.trim()) return
      event.preventDefault()
      addTag(draft)
    } else if (event.key === 'Backspace' && !draft && value.length) {
      setValue(value.slice(0, -1))
    }
  }

  // Pasted text containing separators adds several tags.
  const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    userPaste?.(event)
    const chars = separators.filter((s) => s.length === 1)
    if (separators.includes('Enter')) chars.push('\n')
    let parts = [draft + event.clipboardData.getData('text')]
    for (const char of chars) parts = parts.flatMap((part) => part.split(char))
    if (parts.length < 2) return
    event.preventDefault()
    addTags(parts)
  }

  const onBlur = (event: FocusEvent<HTMLInputElement>) => {
    userBlur?.(event)
    addTag(draft)
  }

  const inputProps = { ...controlProps, onKeyDown }

  return (
    <InputBox {...boxProps} className={cx('tags-input', boxProps.className)}>
      {value.map((tag, i) => (
        <span key={tag} className="tags-input_tag">
          <span className="tags-input_text">{tag}</span>
          <button
            className="tags-input_remove"
            type="button"
            aria-label={`${removeLabel} ${tag}`}
            disabled={disabled}
            onClick={() => removeTag(i)}
          >
            <Icon name="close" />
          </button>
        </span>
      ))}
      {renderMain ? (
        renderMain(inputProps)
      ) : (
        <input
          ref={setEl}
          className="input_control tags-input_control"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onPaste={onPaste}
          onBlur={onBlur}
          {...native}
          {...inputProps}
        />
      )}
      {name && value.map((tag) => <input key={tag} type="hidden" name={name} value={tag} disabled={disabled} />)}
    </InputBox>
  )
}
