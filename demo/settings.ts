// Demo display settings, applied to <html> and remembered per viewer.
import { reactive, watchEffect } from 'vue'

export type Settings = {
  theme: 'dark' | 'light'
  dir: 'ltr' | 'rtl'
  density: 'compact' | 'comfortable'
  attached: boolean
  // The accent gradient (and brand color) preset.
  accent: 'nebula' | 'ember'
  // Where the app's Toaster shows toasts (changed on the Toast showcase).
  toastPlacement: 'top-end' | 'bottom-end' | 'top-center' | 'bottom-center'
}

const key = 'odium-demo-settings'
const defaults: Settings = {
  theme: 'dark',
  dir: 'ltr',
  density: 'compact',
  attached: false,
  accent: 'nebula',
  toastPlacement: 'top-end',
}

function stored(): Partial<Settings> {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}')
  } catch {
    return {}
  }
}

// Display settings from the URL win, so a link (or a screenshot tool) can
// show a given look: ?theme=light&dir=rtl&density=comfortable&attached=true&accent=ember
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
    ...pick('accent', ['nebula', 'ember']),
    ...(params.has('attached') && { attached: params.get('attached') !== 'false' }),
  }
}

function load(): Settings {
  return { ...defaults, ...stored(), ...fromUrl() }
}

export const settings = reactive<Settings>(load())

// The library's presets (sass/_config.scss): the gradient's stops and the
// brand color, set at runtime on :root.
export const accents = {
  nebula: { from: '#06b6d4', to: '#8b5cf6', brand: '#7c5cff' },
  ember: { from: '#ea580c', to: '#15803d', brand: '#ea580c' },
} as const

watchEffect(() => {
  const root = document.documentElement
  root.dataset.theme = settings.theme
  root.dir = settings.dir
  root.dataset.density = settings.density
  const accent = accents[settings.accent] ?? accents.nebula
  root.style.setProperty('--od-gradient-from', accent.from)
  root.style.setProperty('--od-gradient-to', accent.to)
  root.style.setProperty('--od-color-brand', accent.brand)
  try {
    localStorage.setItem(key, JSON.stringify(settings))
  } catch {
    // Storage blocked (private mode…): settings last for the session.
  }
})
