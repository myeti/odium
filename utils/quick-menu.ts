// QuickMenu helpers, shared by the Vue and React implementations: collect the
// headings of a page, follow the one being read while scrolling, and scroll to
// one below the sticky page header.

export type QuickMenuItem = {
  // Id of the element to scroll to.
  id: string
  label: string
  // Heading level (1–6), for indentation. Default: 2.
  level?: number
}

export type QuickMenuController = {
  // Re-evaluates the current item (after the items changed).
  refresh(): void
  // Scrolls to an item and moves the focus to it.
  go(id: string): void
  destroy(): void
}

// Readable, unique ids for headings that have none.
export function slugify(text: string) {
  const slug = text
    .normalize('NFKD')
    .replace(/\p{Mn}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
  return slug || 'section'
}

function levelOf(element: HTMLElement) {
  const level = Number(element.dataset.quickMenuLevel)
  if (Number.isFinite(level) && level >= 1) return Math.min(6, Math.max(1, Math.round(level)))
  const match = /^H([1-6])$/.exec(element.tagName)
  return match ? Number(match[1]) : 2
}

// The headings matching `selector` in `root`, in document order. Hidden ones
// (closed disclosure, inactive tab…) are skipped. The label is the element's
// `data-quick-menu-label`, or its text; the level its `data-quick-menu-level`,
// or its heading level. Elements without an id get one.
export function collectHeadings(root: ParentNode, selector: string, exclude?: Element): QuickMenuItem[] {
  const items: QuickMenuItem[] = []
  const used = new Set<string>()
  for (const element of root.querySelectorAll<HTMLElement>(selector)) {
    if (exclude?.contains(element)) continue
    if (element.checkVisibility && !element.checkVisibility()) continue
    const label = (element.dataset.quickMenuLabel ?? element.textContent ?? '').replace(/\s+/g, ' ').trim()
    if (!label) continue
    if (!element.id) {
      const base = slugify(label)
      let id = base
      for (let n = 2; document.getElementById(id) || used.has(id); n++) id = `${base}-${n}`
      element.id = id
    }
    used.add(element.id)
    items.push({ id: element.id, label, level: levelOf(element) })
  }
  return items
}

// Where headings are collected from: `target` (element or selector), else the
// body of the Page the menu is in, else the document.
export function resolveRoot(menu: Element, target?: string | Element | null): ParentNode {
  if (target && typeof target !== 'string') return target
  if (target) return document.querySelector(target) ?? document
  return menu.closest('.page')?.querySelector(':scope > .page_body') ?? document
}

// Collects now, then again whenever the content changes (debounced to one
// frame). `onItems` is only called when the list actually changed.
export function observeHeadings(
  root: ParentNode,
  selector: string,
  onItems: (items: QuickMenuItem[]) => void,
  exclude?: Element,
): () => void {
  let previous = ''
  let frame = 0
  const collect = () => {
    frame = 0
    const items = collectHeadings(root, selector, exclude)
    const key = JSON.stringify(items)
    if (key === previous) return
    previous = key
    onItems(items)
  }
  collect()
  const observer = new MutationObserver(() => {
    frame ||= requestAnimationFrame(collect)
  })
  observer.observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    // Shown or hidden content: tabs, disclosures.
    attributes: true,
    attributeFilter: ['hidden', 'open'],
  })
  return () => {
    observer.disconnect()
    cancelAnimationFrame(frame)
  }
}

const rem = () =>
  typeof document === 'undefined' ? 14 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 14

// Bottom of the sticky header of the Page the menu is in: content above it is
// hidden.
function headerBottom(menu: Element) {
  const header = menu.closest('.page')?.querySelector(':scope > .page_header')
  return header ? Math.max(0, header.getBoundingClientRect().bottom) : 0
}

const focusable = 'a[href], button, input, select, textarea, [tabindex], [contenteditable]'

// Follows scrolling: the current item is the last one whose heading went past
// the line just under the page header. At the end of the page, the last
// headings may never reach that line: the last visible one wins.
export function createQuickMenu(
  menu: Element,
  options: { items: () => readonly QuickMenuItem[]; onActive: (id: string | null) => void },
): QuickMenuController {
  let frame = 0
  // While scrolling to a clicked item, the clicked item stays current.
  let locked = false
  let unlock: () => void = () => {}
  let current: string | null = null
  const setActive = (id: string | null) => {
    if (id === current) return
    current = id
    options.onActive(id)
  }

  const update = () => {
    frame = 0
    if (locked) return
    const items = options.items()
    if (!items.length) return setActive(null)
    const line = headerBottom(menu) + 2 * rem()
    const scroller = document.scrollingElement
    const atEnd =
      !!scroller &&
      scroller.scrollTop > 0 &&
      Math.ceil(scroller.scrollTop + scroller.clientHeight) >= scroller.scrollHeight - 1
    let active = items[0].id
    let activeTop = -Infinity
    // Headings side by side (grid columns) share a top: the current one
    // stays current among them.
    const tied = new Set<string>()
    for (const item of items) {
      const top = document.getElementById(item.id)?.getBoundingClientRect().top
      if (top === undefined || !(top <= line || (atEnd && top < innerHeight))) continue
      if (Math.abs(top - activeTop) >= 1) tied.clear()
      tied.add(item.id)
      active = item.id
      activeTop = top
    }
    setActive(current && tied.has(current) ? current : active)
  }

  const schedule = () => {
    frame ||= requestAnimationFrame(update)
  }

  document.addEventListener('scroll', schedule, { capture: true, passive: true })
  addEventListener('resize', schedule, { passive: true })
  schedule()

  return {
    refresh: schedule,
    go(id) {
      const target = document.getElementById(id)
      if (!target) return
      unlock()
      locked = true
      setActive(id)

      // Keyboard and screen reader users continue from the section.
      if (!target.matches(focusable)) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })

      // Lands just under the sticky header.
      const margin = target.style.scrollMarginBlockStart
      target.style.scrollMarginBlockStart = `${headerBottom(menu) + rem()}px`
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' })
      target.style.scrollMarginBlockStart = margin

      // Released when scrolling ends (or never started).
      const onScrollEnd = (event: Event) => {
        if (
          event.target === document ||
          event.target === document.scrollingElement ||
          (event.target instanceof Node && event.target.contains(target))
        ) {
          release()
        }
      }
      const release = () => {
        clearTimeout(timer)
        document.removeEventListener('scrollend', onScrollEnd, true)
        locked = false
        unlock = () => {}
        schedule()
      }
      const timer = setTimeout(release, 1000)
      document.addEventListener('scrollend', onScrollEnd, { capture: true })
      unlock = () => {
        clearTimeout(timer)
        document.removeEventListener('scrollend', onScrollEnd, true)
        locked = false
        unlock = () => {}
      }
    },
    destroy() {
      unlock()
      cancelAnimationFrame(frame)
      document.removeEventListener('scroll', schedule, true)
      removeEventListener('resize', schedule)
    },
  }
}
