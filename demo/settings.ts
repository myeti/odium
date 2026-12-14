// Demo display settings, applied to <html> and remembered per viewer.
import { reactive, watchEffect } from 'vue'

export const presets = [
  { id: 'synth', label: 'Synth', description: 'Cyan to violet' },
  { id: 'ember', label: 'Ember', description: 'Dark orange to forest green' },
  { id: 'cobalt', label: 'Cobalt', description: 'Royal blue to teal' },
  { id: 'aurora', label: 'Aurora', description: 'Emerald to sky' },
  { id: 'flare', label: 'Flare', description: 'Rose to amber' },
  { id: 'orchid', label: 'Orchid', description: 'Indigo to fuchsia' },
  { id: 'mono', label: 'Mono', description: 'Monochrome neutral' },
] as const

export type PresetId = (typeof presets)[number]['id']
const presetIds = presets.map((p) => p.id) as readonly PresetId[]

export type Settings = {
  theme: 'dark' | 'light'
  dir: 'ltr' | 'rtl'
  density: 'compact' | 'comfortable'
  attached: boolean
  // Built-in accent preset (`data-preset` on <html>).
  preset: PresetId
  // Where the app's Toaster shows toasts (changed on the Toast showcase).
  toastPlacement: 'top-end' | 'bottom-end' | 'top-center' | 'bottom-center'
}

const key = 'odium-demo-settings'
const defaults: Settings = {
  theme: 'dark',
  dir: 'ltr',
  density: 'compact',
  attached: false,
  preset: 'synth',
  toastPlacement: 'top-end',
}

function normalizePreset(value: unknown): PresetId | undefined {
  if (value === 'nebula') return 'synth'
  return typeof value === 'string' && (presetIds as readonly string[]).includes(value) ? (value as PresetId) : undefined
}

function stored(): Partial<Settings> {
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? '{}') as Record<string, unknown>
    const preset = normalizePreset(raw.preset ?? raw.accent)
    const { accent: _legacy, ...rest } = raw
    return { ...(rest as Partial<Settings>), ...(preset && { preset }) }
  } catch {
    return {}
  }
}

// Display settings from the URL win, so a link (or a screenshot tool) can
// show a given look: ?theme=light&dir=rtl&density=comfortable&attached=true&preset=ember
function fromUrl(): Partial<Settings> {
  const params = new URLSearchParams(location.search)
  const pick = <T extends string>(name: string, values: readonly T[]) => {
    const value = params.get(name) as T | null
    return value && values.includes(value) ? { [name]: value } : {}
  }
  const preset = normalizePreset(params.get('preset') ?? params.get('accent'))
  return {
    ...pick('theme', ['dark', 'light']),
    ...pick('dir', ['ltr', 'rtl']),
    ...pick('density', ['compact', 'comfortable']),
    ...(preset && { preset }),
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
  root.dataset.preset = normalizePreset(settings.preset) ?? defaults.preset
  try {
    localStorage.setItem(key, JSON.stringify(settings))
  } catch {
    // Storage blocked (private mode…): settings last for the session.
  }
})
