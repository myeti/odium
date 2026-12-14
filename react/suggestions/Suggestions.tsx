// Combo list of potential values for the control of the same Field, filtered
// from `items` or fetched with `onInput`. Implements the ARIA combobox pattern:
// the control's input owns the focus, options are referenced with
// aria-activedescendant.
import { useEffect, useId, useRef, useState } from 'react'
import { anchor, cx, filterOptions, normalizeOptions, type Option, type OptionObject } from '../../utils'
import { useField } from '../field/context'
import { useLatest } from '../_internal/useLatest'

export type SuggestionsProps = {
  items?: Option<string>[]
  onInput?: (query: string) => Option<string>[] | Promise<Option<string>[]>
  limit?: number
  minChars?: number
  debounce?: number
}

export function Suggestions({ items, onInput, limit = 8, minChars = 0, debounce = 150 }: SuggestionsProps) {
  const field = useField()
  const listId = useId()
  const popup = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState(-1)
  const [results, setResults] = useState<OptionObject<string>[]>([])
  const control = field?.control ?? null
  const query = control?.query
  const open = expanded && results.length > 0
  const activeId = open && active >= 0 ? `${listId}-${active}` : undefined
  const request = useRef(0)

  const excludeKey = control?.exclude?.join('\n')

  const update = async (q: string) => {
    const current = ++request.current
    if (q.length < minChars) return setResults([])
    let list: Option<string>[]
    try {
      list = onInput ? await onInput(q) : (items ?? [])
    } catch {
      if (current === request.current) setResults([])
      return
    }
    if (current !== request.current) return
    const options = normalizeOptions(list)
    const exclude = control?.exclude ?? []
    const excluded = new Set(exclude)
    setResults(
      onInput
        ? options.filter((o) => !excluded.has(o.value)).slice(0, Math.max(0, limit))
        : filterOptions(options, q, { limit, exclude }),
    )
    setActive(-1)
  }

  // Results follow the query, items, and excluded values; only typing opens the list.
  useEffect(() => {
    if (query === undefined) return
    const timer = setTimeout(() => void update(query), onInput ? debounce : 0)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, items, excludeKey, limit, minChars])

  const pick = (option: OptionObject<string>) => {
    control?.pick(option.value)
    setExpanded(false)
  }

  const onKeyDown = (event: { key: string; preventDefault(): void }) => {
    const count = results.length
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault()
        if (!open) {
          setExpanded(true)
          void update(query ?? '')
          return
        }
        if (event.key === 'ArrowDown') setActive(active + 1 >= count ? 0 : active + 1)
        else setActive(active - 1 < 0 ? count - 1 : active - 1)
        break
      case 'Enter':
        if (open && active >= 0) {
          event.preventDefault()
          pick(results[active])
        }
        break
      case 'Escape':
        if (open) {
          event.preventDefault()
          setExpanded(false)
        }
        break
      case 'Tab':
        setExpanded(false)
    }
  }

  useEffect(() => {
    if (open && active >= 0)
      popup.current?.querySelector('.suggestions_item.active')?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  // Latest handler, so the registered binding only changes with its state.
  const keyDown = useLatest(onKeyDown)
  const setSuggestions = field?.setSuggestions
  useEffect(() => {
    setSuggestions?.({ listId, open, activeId, onKeyDown: (e) => keyDown.current(e) })
  }, [setSuggestions, listId, open, activeId, keyDown])
  useEffect(() => () => setSuggestions?.(null), [setSuggestions])

  // Open on typing (not on a picked or programmatic value); close when the
  // focus leaves the control.
  useEffect(() => {
    const target = control?.anchor()
    const input = control?.input()
    if (!target || !input) return
    const onInputEvent = () => setExpanded(true)
    const onFocusOut = (event: FocusEvent) => {
      if (!target.contains(event.relatedTarget as Node)) setExpanded(false)
    }
    input.addEventListener('input', onInputEvent)
    target.addEventListener('focusout', onFocusOut)
    return () => {
      input.removeEventListener('input', onInputEvent)
      target.removeEventListener('focusout', onFocusOut)
    }
  }, [control])

  useEffect(() => {
    const el = popup.current
    const target = control?.anchor()
    if (!el || !target) return
    if (!open) {
      if (el.matches(':popover-open')) el.hidePopover()
      return
    }
    if (!el.matches(':popover-open')) el.showPopover()
    return anchor(el, target)
  }, [open, control])

  return (
    <div ref={popup} popover="manual" className="suggestions">
      <ul id={listId} className="suggestions_list" role="listbox" aria-labelledby={field?.labelId}>
        {results.map((option, i) => (
          <li
            id={`${listId}-${i}`}
            key={option.value}
            className={cx('suggestions_item', i === active && 'active')}
            role="option"
            aria-selected={i === active}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => pick(option)}
          >
            <span className="suggestions_label">{option.label}</span>
            {option.hint && <span className="suggestions_hint">{option.hint}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
