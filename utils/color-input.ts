// ColorInput logic shared by the Vue and React implementations.

// "#rgb", "#rrggbb" (the "#" optional, any case) → "#rrggbb"; null otherwise.
export function normalizeHex(text: string): string | null {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim())
  if (!match) return null
  const hex = match[1].toLowerCase()
  return `#${hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex}`
}

// Swatches: a plain color (its own label) or an object. Invalid colors are
// dropped.
export function normalizeSwatches(
  swatches: readonly (string | { value: string; label?: string })[],
): { value: string; label: string }[] {
  return swatches.flatMap((s) => {
    const raw = typeof s === 'string' ? s : s.value
    const value = normalizeHex(raw)
    const label = typeof s === 'string' ? undefined : s.label?.trim()
    return value ? [{ value, label: label || value }] : []
  })
}

// Arrow keys in the swatch group (a radio group): next / previous following
// the reading direction of `el`, Home / End. The index to move to, or null.
export function swatchKeyIndex(key: string, el: Element, index: number, count: number): number | null {
  if (count <= 0) return null
  const current = index >= 0 && index < count ? index : 0
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  if (key === 'ArrowDown') return (current + 1) % count
  if (key === 'ArrowUp') return (current - 1 + count) % count
  if (key !== 'ArrowLeft' && key !== 'ArrowRight') return null
  const rtl = getComputedStyle(el).direction === 'rtl'
  const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
  return key === forward ? (current + 1) % count : (current - 1 + count) % count
}
