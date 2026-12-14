// GridItem: its spans as custom properties, shared by both implementations.
// A span of 0 hides the item at that width (`cols`, then `medium` from a
// 48rem container, `large` from 64rem); a larger one shows it again.
export function gridItemStyle(spans: {
  cols?: number
  rows?: number
  medium?: number
  large?: number
}): Record<string, string | number> {
  const style: Record<string, string | number> = {}
  if (spans.cols) style['--od-grid-item-cols'] = spans.cols
  if (spans.cols === 0) style['--od-grid-item-display'] = 'none'
  if (spans.rows) style['--od-grid-item-rows'] = spans.rows
  for (const size of ['medium', 'large'] as const) {
    const span = spans[size]
    if (span === undefined) continue
    if (span > 0) style[`--od-grid-item-cols-${size}`] = span
    style[`--od-grid-item-display-${size}`] = span > 0 ? 'block' : 'none'
  }
  return style
}
