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
    return value ? [{ value, label: (typeof s === 'string' ? undefined : s.label) ?? value }] : []
  })
}

// Arrow keys in the swatch group (a radio group): next / previous following
// the reading direction of `el`, Home / End. The index to move to, or null.
export function swatchKeyIndex(key: string, el: Element, index: number, count: number): number | null {
  const rtl = getComputedStyle(el).direction === 'rtl'
  const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
  const backward = rtl ? 'ArrowRight' : 'ArrowLeft'
  switch (key) {
    case forward:
    case 'ArrowDown':
      return (index + 1) % count
    case backward:
    case 'ArrowUp':
      return (index - 1 + count) % count
    case 'Home':
      return 0
    case 'End':
      return count - 1
    default:
      return null
  }
}
