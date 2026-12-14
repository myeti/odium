// StatCard logic shared by the Vue and React implementations.

export type Trend = 'up' | 'down' | 'flat'

// Sparkline coordinates in a `0 0 100 <height>` viewBox, with room for the
// stroke at the top and bottom. A flat series is drawn in the middle.
export const sparklineHeight = 32

export function sparkline(values: readonly number[]): { line: string; area: string } | null {
  const points = values.filter(Number.isFinite)
  if (points.length < 2) return null
  const min = Math.min(...points)
  const max = Math.max(...points)
  const pad = 2
  const y = (v: number) =>
    max === min ? sparklineHeight / 2 : pad + (1 - (v - min) / (max - min)) * (sparklineHeight - 2 * pad)
  const coords = points.map((v, i) => `${round((i / (points.length - 1)) * 100)},${round(y(v))}`)
  const line = coords.join(' ')
  return { line, area: `0,${sparklineHeight} ${line} 100,${sparklineHeight}` }
}

const round = (n: number) => Math.round(n * 100) / 100

const deltaFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 })

// Direction of a delta: the sign of a number, or of a text's leading sign.
export function trendOf(delta: number | string | undefined): Trend | undefined {
  if (delta === undefined || delta === '') return undefined
  if (typeof delta === 'number') {
    if (!Number.isFinite(delta)) return undefined
    return delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat'
  }
  const text = delta.trim()
  if (!text) return undefined
  if (/^[+-−–]?0+([.,]0+)?\s*%?$/.test(text)) return 'flat'
  if (/^[-−–]/.test(text)) return 'down'
  if (/^[+]/.test(text)) return 'up'
  return /\d/.test(text) ? 'up' : undefined
}

// Numbers are percentages: +12.5%, −3%, 0%.
export function deltaText(delta: number | string): string {
  if (typeof delta === 'string') return delta
  if (!Number.isFinite(delta)) return ''
  const rounded = Math.round(delta * 10) / 10
  const abs = deltaFormat.format(Math.abs(rounded))
  return `${rounded > 0 ? '+' : rounded < 0 ? '−' : ''}${abs}%`
}
