// A ⌘K command menu: a native <dialog> opened with showModal() (top layer,
// inert background, Escape), toggled by a global hotkey. Its search input is
// an ARIA combobox: it keeps the focus and references the active option of
// the listbox with aria-activedescendant. Options are filtered and ranked as
// you type (utils/command-palette), grouped under their group's label.
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { cx, isHotkey, keyShortcuts, nextEnabled, searchCommands } from '../../utils'
import { Icon } from '../_internal/Icon'
import { Media } from '../_internal/Media'
import { useControllable } from '../_internal/useControllable'

export type CommandItem = {
  id: string
  label: string
  // Commands sharing a group are listed under its label.
  group?: string
  description?: string
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  // Keys shown on the inline-end (e.g. ['⌘', 'S']). Informative only: the
  // palette doesn't bind them.
  shortcut?: string[]
  // Extra search terms.
  keywords?: string[]
  // Route, navigated to when the command runs (with `navigate` when set).
  to?: string
  disabled?: boolean
  action?: () => void
}

export type CommandPaletteProps = Omit<ComponentPropsWithRef<'dialog'>, 'open' | 'onSelect'> & {
  items: readonly CommandItem[]
  // Controlled state. Omit to let the palette manage it, from `defaultOpen`.
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  placeholder?: string
  // Accessible name of the dialog, the input and the list.
  label?: string
  emptyLabel?: string
  // Meta + key on Apple platforms, Ctrl + key elsewhere, toggles the
  // palette; false: no hotkey.
  hotkey?: string | false
  // Maximum number of results.
  limit?: number
  // Footer hints.
  navigateLabel?: string
  selectLabel?: string
  closeLabel?: string
  // A command was run.
  onSelect?: (item: CommandItem) => void
  // Router navigation for the commands' `to` (e.g. react-router's
  // `useNavigate()`); `location.assign` otherwise.
  navigate?: (to: string) => void
}

const assign = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === 'function') ref(value)
  else if (ref) ref.current = value
}

export function CommandPalette({
  items,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placeholder = 'Search commands…',
  label = 'Command palette',
  emptyLabel = 'No results',
  hotkey = 'k',
  limit,
  navigateLabel = 'to navigate',
  selectLabel = 'to select',
  closeLabel = 'to close',
  onSelect,
  navigate,
  className,
  ref,
  onCancel,
  onClose,
  onPointerDown,
  onClick,
  ...props
}: CommandPaletteProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const listId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const pressedOutside = useRef(false)
  const scrollToActive = useRef(false)
  const [query, setQuery] = useState('')
  const { sections, results } = useMemo(() => searchCommands(items, query, limit), [items, query, limit])
  const [active, setActive] = useState(() => nextEnabled(results, -1))
  const activeId = active >= 0 ? `${listId}-${active}` : undefined

  // A new query activates the first enabled result; changed items keep the
  // active one when it's still there. (Adjusted while rendering.)
  const [previous, setPrevious] = useState({ query, results })
  if (previous.results !== results) {
    setPrevious({ query, results })
    if (previous.query !== query || !results[active] || results[active].disabled) setActive(nextEnabled(results, -1))
  }

  useLayoutEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) {
      previousFocus.current = document.activeElement as HTMLElement | null
      setQuery('')
      setActive(nextEnabled(results, -1))
      el.showModal()
      input.current?.focus()
      if (list.current) list.current.scrollTop = 0
    } else if (!open && el.open) {
      el.close()
    }
    // On opening only: the first result becomes active then, not as they change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Closing (rather than just removing) restores the focus.
  useLayoutEffect(() => {
    const el = dialog.current
    return () => {
      if (el?.open) el.close()
    }
  }, [])

  // A new query starts from the top of the list.
  useLayoutEffect(() => {
    if (list.current) list.current.scrollTop = 0
  }, [query])

  // After a keyboard move, the active option scrolls into view.
  useLayoutEffect(() => {
    if (!scrollToActive.current) return
    scrollToActive.current = false
    list.current?.querySelector('.command-palette_option.active')?.scrollIntoView({ block: 'nearest' })
  }, [active])

  // The hotkey, wherever the focus is.
  const toggle = useRef(() => {})
  useLayoutEffect(() => {
    toggle.current = () => setOpen(!open)
  })
  useEffect(() => {
    if (!hotkey) return
    const onKeydown = (event: globalThis.KeyboardEvent) => {
      if (!isHotkey(event, hotkey)) return
      event.preventDefault()
      if (!event.repeat) toggle.current()
    }
    document.addEventListener('keydown', onKeydown)
    return () => document.removeEventListener('keydown', onKeydown)
  }, [hotkey])

  const run = (item: CommandItem) => {
    if (item.disabled) return
    // Synchronously: the focus is back where it was before the command runs.
    dialog.current?.close()
    setOpen(false)
    onSelect?.(item)
    item.action?.()
    if (item.to) {
      if (navigate) navigate(item.to)
      else location.assign(item.to)
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault()
        scrollToActive.current = true
        setActive(nextEnabled(results, active, event.key === 'ArrowDown' ? 1 : -1))
        return
      case 'Enter': {
        const item = results[active]
        if (!item) return
        event.preventDefault()
        run(item)
      }
    }
  }

  // A click on the ::backdrop targets the dialog, outside its box. Both ends of
  // the click must be outside, so selecting text past the edge doesn't close it.
  const outside = (event: MouseEvent) => {
    const el = dialog.current
    if (!el || event.target !== el) return false
    const r = el.getBoundingClientRect()
    return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom
  }

  let index = 0

  return (
    <dialog
      ref={(node) => {
        dialog.current = node
        assign(ref, node)
      }}
      className={cx('command-palette', className)}
      aria-label={label}
      {...props}
      // Escape: closed through the state, so a controlled `open` stays in charge.
      onCancel={(event) => {
        onCancel?.(event)
        event.preventDefault()
        setOpen(false)
      }}
      onClose={(event) => {
        onClose?.(event)
        if (open) setOpen(false)
        // The browser restores the focus; this covers a focus lost in the meantime.
        const current = document.activeElement
        if ((!current || current === document.body) && previousFocus.current?.isConnected) previousFocus.current.focus()
        previousFocus.current = null
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        pressedOutside.current = outside(event)
        // The input keeps the focus (the list's own target is its scrollbar).
        if (event.target !== input.current && event.target !== list.current) event.preventDefault()
      }}
      onClick={(event) => {
        onClick?.(event)
        if (pressedOutside.current && outside(event)) setOpen(false)
        pressedOutside.current = false
      }}
    >
      <div className="command-palette_search">
        <span className="command-palette_search-icon">
          <Icon name="search" />
        </span>
        <input
          ref={input}
          className="command-palette_input"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-activedescendant={activeId}
          aria-label={label}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck="false"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>
      <div id={listId} ref={list} className="command-palette_list" role="listbox" aria-label={label}>
        {sections.map((section, s) => (
          <div
            key={section.group ?? ''}
            className="command-palette_group"
            role={section.group ? 'group' : 'presentation'}
            aria-labelledby={section.group ? `${listId}-group-${s}` : undefined}
          >
            {section.group && (
              <div id={`${listId}-group-${s}`} className="command-palette_group-label" role="presentation">
                {section.group}
              </div>
            )}
            {section.items.map((item) => {
              const i = index++
              return (
                <div
                  key={item.id}
                  id={`${listId}-${i}`}
                  className={cx('command-palette_option', i === active && 'active', item.disabled && 'disabled')}
                  role="option"
                  aria-selected={i === active}
                  aria-disabled={item.disabled || undefined}
                  aria-keyshortcuts={keyShortcuts(item.shortcut)}
                  // The pointer activates the option it moves over (not one scrolled under it).
                  onPointerMove={() => i !== active && !item.disabled && setActive(i)}
                  onClick={() => run(item)}
                >
                  {item.icon && (
                    <span className="command-palette_icon">
                      <Media src={item.icon} />
                    </span>
                  )}
                  <span className="command-palette_text">
                    <span className="command-palette_label">{item.label}</span>
                    {item.description && <span className="command-palette_description">{item.description}</span>}
                  </span>
                  {/* Exposed with aria-keyshortcuts. */}
                  {!!item.shortcut?.length && (
                    <span className="command-palette_shortcut" aria-hidden="true">
                      {item.shortcut.map((key, k) => (
                        <kbd key={k} className="command-palette_key">
                          {key}
                        </kbd>
                      ))}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <p className="command-palette_empty" role="status">
        {results.length ? '' : emptyLabel}
      </p>
      {/* A visual aid: the combobox role already conveys the keys. */}
      <footer className="command-palette_footer" aria-hidden="true">
        <span className="command-palette_hint">
          <kbd className="command-palette_key">↑</kbd>
          <kbd className="command-palette_key">↓</kbd>
          {navigateLabel}
        </span>
        <span className="command-palette_hint">
          <kbd className="command-palette_key">↵</kbd>
          {selectLabel}
        </span>
        <span className="command-palette_hint">
          <kbd className="command-palette_key">Esc</kbd>
          {closeLabel}
        </span>
      </footer>
    </dialog>
  )
}
