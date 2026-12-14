// The MainMenu's drawer state on small screens (below `tablet`), where the
// menu is off-canvas: the PageHeader's menu button opens it. The button and
// the menu are siblings (in the Page, before it), not parent and child, hence
// a store rather than a context. One MainMenu per document.

export type MainMenuDrawer = {
  // Id of the mounted MainMenu (the button's `aria-controls`).
  id: string | null
  open: boolean
}

const initial: MainMenuDrawer = { id: null, open: false }
let state = initial
let opener: HTMLElement | null = null
const listeners = new Set<() => void>()

function set(next: Partial<MainMenuDrawer>) {
  state = { ...state, ...next }
  listeners.forEach((listener) => listener())
}

export const mainMenuDrawer = {
  get: () => state,
  // Before hydration: no menu known yet, closed.
  initial: () => initial,
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  register(id: string) {
    opener = null
    set({ id, open: false })
    return () => {
      if (state.id === id) {
        opener = null
        set({ id: null, open: false })
      }
    }
  },
  open(from?: HTMLElement | null) {
    opener = from ?? null
    if (!state.open) set({ open: true })
  },
  // `returnFocus`: back to the button that opened it (Escape).
  close(returnFocus = false) {
    if (!state.open) return
    set({ open: false })
    if (returnFocus) opener?.focus()
    opener = null
  },
  toggle(from?: HTMLElement | null) {
    if (state.open) mainMenuDrawer.close()
    else mainMenuDrawer.open(from)
  },
}

// The breakpoint below which the menu is a drawer (`tablet`).
export const drawerQuery = '(width < 48rem)'
