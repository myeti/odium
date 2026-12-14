// Searchable select (APG combobox with a listbox popup): typing in the input
// filters the options; the focus stays in the input and the active option is
// referenced with aria-activedescendant. One value, or several with
// `multiple` (shown as tags before the input). No free text: on blur the
// input shows the selection again. The list is a top-layer popover kept under
// the box by utils/anchor.
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithRef,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { anchor, cx, matchOptions, moveActive, normalizeOptions, type Option, type OptionObject } from '../../utils'
import { Icon } from '../_internal/Icon'
import { InputBox } from '../_internal/InputBox'
import { useControl, type ControlProps } from '../_internal/useControl'
import { useControllable } from '../_internal/useControllable'
import { useMergedRef } from '../_internal/useMergedRef'

type NativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  keyof ControlProps | 'type' | 'value' | 'defaultValue' | 'onChange' | 'name' | 'placeholder' | 'multiple'
>

type Common<V> = ControlProps &
  NativeProps & {
    options: Option<V>[]
    placeholder?: string
    // A button emptying the value.
    clearable?: boolean
    // Submitted as a hidden input (one per value with `multiple`).
    name?: string
    emptyLabel?: string
    clearLabel?: string
    removeLabel?: string
    // Replaces the chevron.
    arrow?: ReactNode
    // Replaces the input; receives the props to spread on your control.
    renderMain?: (props: Record<string, unknown>) => ReactNode
  }

type Single<V> = { multiple?: false; value?: V | null; defaultValue?: V | null; onChange?: (value: V | null) => void }
// Several values, shown as tags.
type Multiple<V> = { multiple: true; value?: V[]; defaultValue?: V[]; onChange?: (value: V[]) => void }

export type ComboboxProps<V extends string | number = string> = Common<V> & (Single<V> | Multiple<V>)

export function Combobox<V extends string | number = string>(props: ComboboxProps<V>) {
  const {
    id,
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
    options,
    multiple,
    placeholder,
    clearable,
    name,
    emptyLabel = 'No results',
    clearLabel = 'Clear',
    removeLabel = 'Remove',
    arrow = <Icon name="chevronDown" />,
    renderMain,
    value: valueProp,
    defaultValue,
    onChange,
    onKeyDown: userKeyDown,
    ref,
    ...native
  } = props
  const [value, setValue] = useControllable<V | V[] | null>(
    valueProp,
    defaultValue ?? (multiple ? [] : null),
    onChange as (value: V | V[] | null) => void,
  )
  const { field, el, box, boxProps, controlProps } = useControl(props, value, { customRequired: true })
  const setEl = useMergedRef(el as Ref<HTMLInputElement>, ref)

  const listId = useId()
  const popup = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  // Single: the user typed since the last pick, the input shows the query
  // instead of the selected label.
  const [editing, setEditing] = useState(false)
  // Index (in `items`) of the active option, -1 for none.
  const [active, setActive] = useState(-1)
  // Set by the keyboard: the active option is scrolled into view.
  const scroll = useRef(false)

  const items = useMemo(() => normalizeOptions(options), [options])
  const labelMap = useMemo(() => new Map(items.map((o) => [o.value, o.label])), [items])
  const values: V[] = useMemo(
    () => (multiple ? (Array.isArray(value) ? value : []) : value == null ? [] : [value as V]),
    [multiple, value],
  )
  const selectedSet = useMemo(() => new Set(values), [values])
  const labelOf = (v: V) => labelMap.get(v) ?? String(v)
  const isSelected = (option: OptionObject<V>) => selectedSet.has(option.value)

  const searching = multiple || editing
  const text = searching ? query : values.length ? labelOf(values[0]) : ''
  const visible = useMemo(() => matchOptions(items, searching ? query : ''), [items, searching, query])
  const optionId = (i: number) => `${listId}-${i}`
  const activeId = open && visible.includes(active) ? optionId(active) : undefined
  // Hidden inputs: one per value, or a single one (empty when null).
  const submitted = multiple ? values.map(String) : [values.length ? String(values[0]) : '']

  const show = (step: -1 | 0 | 1 = 0) => {
    setOpen(true)
    // Single: starts from the selected option.
    const current = multiple ? undefined : visible.find((i) => isSelected(items[i]) && !items[i].disabled)
    setActive(current ?? (step ? moveActive(items, visible, -1, step) : -1))
  }

  const close = () => {
    setOpen(false)
    setActive(-1)
  }

  // Drops the typed text: the input shows the selection again.
  const reset = () => {
    setQuery('')
    setEditing(false)
  }

  const pick = (i: number) => {
    const option = items[i]
    if (!option || option.disabled) return
    if (multiple) {
      // Picking a selected option unselects it; the list stays open.
      setValue(isSelected(option) ? values.filter((v) => v !== option.value) : [...values, option.value])
      setQuery('')
      setActive(i)
    } else {
      setValue(option.value)
      reset()
      close()
    }
  }

  const remove = (v: V) => {
    setValue(values.filter((x) => x !== v))
    // The remove button disappears: keep the focus in the control.
    el.current?.focus()
  }

  const clear = () => {
    setValue(multiple ? [] : null)
    reset()
    el.current?.focus()
  }

  const onInput = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value
    setQuery(next)
    setEditing(true)
    setOpen(true)
    // The first match is active, so Enter picks it.
    setActive(next.trim() ? moveActive(items, matchOptions(items, next), -1, 1) : -1)
    scroll.current = true
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    userKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault()
        const step = event.key === 'ArrowDown' ? 1 : -1
        // Alt+↓ opens without moving, Alt+↑ closes.
        if (event.altKey) {
          if (step === -1) close()
          else if (!open) show()
          return
        }
        if (!open) show(step)
        else setActive(moveActive(items, visible, active, step))
        scroll.current = true
        break
      }
      case 'Enter':
        // Never submits the form while the list is open.
        if (!open) return
        event.preventDefault()
        if (active >= 0 && visible.includes(active)) pick(active)
        break
      case 'Escape':
        if (open) {
          event.preventDefault()
          close()
        } else if (query || editing) {
          event.preventDefault()
          reset()
        }
        break
      case 'Tab':
        close()
        break
      case 'Backspace':
        if (multiple && !query && values.length) setValue(values.slice(0, -1))
    }
  }

  // The pointer anywhere in the box keeps the focus in the input; outside the
  // input and the buttons, it toggles the list.
  const onBoxPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled || event.button !== 0) return
    const target = event.target as Element
    if (popup.current?.contains(target)) return
    if (target === el.current) {
      if (!open) show()
      return
    }
    event.preventDefault()
    el.current?.focus()
    if (target.closest('button')) return
    if (open) close()
    else show()
  }

  const onBoxBlur = (event: FocusEvent<HTMLDivElement>) => {
    boxProps.onBlur(event)
    if (box.current?.contains(event.relatedTarget as Node | null)) return
    close()
    reset()
  }

  // Shows the popover under the box, at least as wide as it; closes on a
  // pointer down outside.
  useEffect(() => {
    const node = popup.current
    const target = box.current
    if (!node || !target) return
    if (!open) {
      if (node.matches(':popover-open')) node.hidePopover()
      return
    }
    if (!node.matches(':popover-open')) node.showPopover()
    const fit = () => (node.style.minInlineSize = `${target.getBoundingClientRect().width}px`)
    fit()
    const release = anchor(node, target, { align: 'start', onPlace: fit })
    const onOutside = (event: globalThis.PointerEvent) => {
      if (!target.contains(event.target as Node)) {
        setOpen(false)
        setActive(-1)
      }
    }
    document.addEventListener('pointerdown', onOutside, true)
    return () => {
      release()
      document.removeEventListener('pointerdown', onOutside, true)
    }
    // Placed when it opens; `box` is a stable ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (!scroll.current) return
    scroll.current = false
    popup.current?.querySelector('.combobox_option.active')?.scrollIntoView({ block: 'nearest' })
  }, [active, open])

  // Spread on the input (or the `renderMain` control).
  const inputProps = {
    ...controlProps,
    role: 'combobox',
    'aria-autocomplete': 'list' as const,
    'aria-expanded': open,
    'aria-controls': listId,
    'aria-activedescendant': activeId,
    placeholder: multiple && values.length ? undefined : placeholder,
    value: text,
    onChange: onInput,
    onKeyDown,
  }

  const extra = (
    <>
      {clearable && values.length > 0 && (
        <button
          className="input_button combobox_clear"
          type="button"
          aria-label={clearLabel}
          disabled={disabled}
          onClick={clear}
        >
          <Icon name="close" />
        </button>
      )}
      <span className="combobox_arrow">{arrow}</span>
      <div ref={popup} popover="manual" className="combobox_popup">
        <ul
          id={listId}
          className="combobox_list"
          role="listbox"
          aria-labelledby={field?.labelId}
          aria-multiselectable={multiple || undefined}
        >
          {visible.map((i) => (
            <li
              id={optionId(i)}
              key={
                typeof items[i].value === 'string' || typeof items[i].value === 'number' ? String(items[i].value) : i
              }
              className={cx(
                'combobox_option',
                i === active && 'active',
                isSelected(items[i]) && 'selected',
                items[i].disabled && 'disabled',
              )}
              role="option"
              aria-selected={multiple ? isSelected(items[i]) : i === active}
              aria-disabled={items[i].disabled || undefined}
              onPointerDown={(e) => e.preventDefault()}
              onPointerMove={() => !items[i].disabled && setActive(i)}
              onClick={() => pick(i)}
            >
              <span className="combobox_check">
                <Icon name="check" />
              </span>
              <span className="combobox_label">{items[i].label}</span>
              {items[i].hint && <span className="combobox_hint">{items[i].hint}</span>}
            </li>
          ))}
        </ul>
        <div className="combobox_empty" role="status">
          {visible.length ? '' : emptyLabel}
        </div>
      </div>
    </>
  )

  return (
    <InputBox
      {...boxProps}
      className={cx('combobox', multiple && 'multiple', open && 'open', boxProps.className)}
      extra={extra}
      onPointerDown={onBoxPointerDown}
      onBlur={onBoxBlur}
    >
      {multiple &&
        values.map((v) => (
          <span key={v} className="combobox_tag">
            <span className="combobox_tag-text">{labelOf(v)}</span>
            <button
              className="combobox_remove"
              type="button"
              aria-label={`${removeLabel} ${labelOf(v)}`}
              disabled={disabled}
              onClick={() => remove(v)}
            >
              <Icon name="close" />
            </button>
          </span>
        ))}
      {renderMain ? (
        // The handlers it receives use refs when called, not during render.
        // eslint-disable-next-line react-hooks/refs
        renderMain(inputProps)
      ) : (
        <input
          ref={setEl}
          className="input_control combobox_control"
          type="text"
          autoComplete="off"
          {...native}
          {...inputProps}
        />
      )}
      {name && submitted.map((v, i) => <input key={i} type="hidden" name={name} value={v} disabled={disabled} />)}
    </InputBox>
  )
}
