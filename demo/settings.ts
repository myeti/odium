// Demo display settings, applied to <html> and remembered per viewer.
import { reactive, watchEffect } from 'vue'

export type Settings = {
  theme: 'dark' | 'light'
  dir: 'ltr' | 'rtl'
  density: 'compact' | 'comfortable'
  attached: boolean
  // Where the app's Toaster shows toasts (changed on the Toast showcase).
  toastPlacement: 'top-end' | 'bottom-end' | 'top-center' | 'bottom-center'
}

const key = 'odium-demo-settings'
const defaults: Settings = { theme: 'dark', dir: 'ltr', density: 'compact', attached: false, toastPlacement: 'top-end' }

function stored(): Partial<Settings> {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}')
  } catch {
    return {}
  }
}

// Display settings from the URL win, so a link (or a screenshot tool) can
// show a given look: ?theme=light&dir=rtl&density=comfortable&attached=true
function fromUrl(): Partial<Settings> {
  const params = new URLSearchParams(location.search)
  const pick = <T extends string>(name: string, values: readonly T[]) => {
    const value = params.get(name) as T | null
    return value && values.includes(value) ? { [name]: value } : {}
  }
  return {
    ...pick('theme', ['dark', 'light']),
    ...pick('dir', ['ltr', 'rtl']),
    ...pick('density', ['compact', 'comfortable']),
    ...(params.has('attached') && { attached: params.get('attached') !== 'false' }),
  }
}

function load(): Settings {
  return { ...defaults, ...stored(), ...fromUrl() }
}

export const settings = reactive<Settings>(load())

watchEffect(() => {
  const root = document.documentElement
  root.dataset.theme = settings.theme
  root.dir = settings.dir
  root.dataset.density = settings.density
  try {
    localStorage.setItem(key, JSON.stringify(settings))
  } catch {
    // Storage blocked (private mode…): settings last for the session.
  }
})
