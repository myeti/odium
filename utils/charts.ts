// Scales, geometry and formatting shared by the chart components (ColumnChart,
// LineChart, PieChart, DonutChart). Framework-agnostic.
//
// Cartesian charts compute their geometry in CSS px from the plot's measured
// size (see `observeSize`), so shapes are never distorted and text stays HTML
// (crisp, RTL-aware). Radial charts draw in a fixed 100 × 100 viewBox.

export type ChartTone = 'main' | 'danger' | 'warn' | 'success' | 'invert'
export type Point = { x: number; y: number }
export type Size = { width: number; height: number; rem: number }

// --- Colors -----------------------------------------------------------------

export const paletteSize = 6

const toneColors: Record<ChartTone, string> = {
  main: 'var(--od-color-primary)',
  danger: 'var(--od-color-danger)',
  warn: 'var(--od-color-warning)',
  success: 'var(--od-color-success)',
  invert: 'var(--od-color-text)',
}

// A series / slice color: explicit color, then tone, then the theme's
// categorical palette in order (by position, so a color follows its entity).
export function chartColor(index: number, color?: string, tone?: ChartTone): string {
  return color ?? (tone ? toneColors[tone] : `var(--od-color-chart-${(index % paletteSize) + 1})`)
}

// --- Formatting ---------------------------------------------------------------

const compact = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 })
const full = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const percent = new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 1 })

// Axis ticks.
export const formatCompact = (value: number) => compact.format(value)
// Tooltips, legends and data tables: the exact value.
export const formatFull = (value: number) => full.format(value)
// `share` between 0 and 1.
export const formatPercent = (share: number) => percent.format(share)

// --- Scales -----------------------------------------------------------------

// A "nice" step (1, 2, 2.5 or 5 × 10^n) splitting `span` in about `count` parts.
export function niceStep(span: number, count: number): number {
  const raw = span / Math.max(count, 1)
  const power = 10 ** Math.floor(Math.log10(raw))
  const f = raw / power
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * power
}

const tidy = (n: number) => Number(n.toPrecision(12))

export type NiceScale = { min: number; max: number; ticks: number[] }

// Domain rounded outwards to nice ticks. `zero` includes the 0 baseline.
// A given `min` / `max` is kept as is.
export function niceScale(
  values: number[],
  options: { min?: number; max?: number; count?: number; zero?: boolean } = {},
): NiceScale {
  const { count = 5, zero = false } = options
  const data = zero ? [...values, 0] : values
  let lo = options.min ?? (data.length ? Math.min(...data) : 0)
  let hi = options.max ?? (data.length ? Math.max(...data) : 1)
  if (lo === hi) {
    const pad = Math.abs(lo) / 2 || 1
    if (options.min === undefined && !(zero && lo === 0)) lo -= pad
    if (options.max === undefined) hi += pad
  }
  if (hi < lo) [lo, hi] = [hi, lo]
  const step = niceStep(hi - lo, count)
  const min = options.min ?? tidy(Math.floor(lo / step + 1e-9) * step)
  const max = options.max ?? tidy(Math.ceil(hi / step - 1e-9) * step)
  const ticks: number[] = []
  for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-9; v += step) ticks.push(tidy(v))
  return { min, max, ticks }
}

// Maps a domain to a range, linearly.
export function linear(domain: [number, number], range: [number, number]): (value: number) => number {
  const [d0, d1] = domain
  const [r0, r1] = range
  return (value) => (d1 === d0 ? r0 : r0 + ((value - d0) / (d1 - d0)) * (r1 - r0))
}

// About one tick every 3rem of plot height, 2 to 6.
export const tickCount = (height: number, rem: number) => Math.min(6, Math.max(2, Math.round(height / (3 * rem))))

// Shows one category label every `step` so they don't overlap (estimated from
// the longest label at the axis' font size).
export function labelStep(labels: string[], width: number, rem: number): number {
  const longest = Math.max(1, ...labels.map((l) => l.length))
  const size = longest * 0.55 * 0.8 * rem + rem
  return Math.max(1, Math.ceil((labels.length * size) / Math.max(width, 1)))
}

// --- Measuring --------------------------------------------------------------

export function remSize(): number {
  return typeof document === 'undefined' ? 14 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 14
}

// Calls back with the element's content size (and the rem size), now and on
// every resize. Returns a cleanup function.
export function observeSize(el: Element, callback: (size: Size) => void): () => void {
  const observer = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect
    callback({ width, height, rem: remSize() })
  })
  observer.observe(el)
  return () => observer.disconnect()
}

export const isRtl = (el: Element) => getComputedStyle(el).direction === 'rtl'

// Pointer position in the element, x along the reading direction.
export function pointerIn(el: Element, event: { clientX: number; clientY: number }): Point {
  const r = el.getBoundingClientRect()
  return { x: isRtl(el) ? r.right - event.clientX : event.clientX - r.left, y: event.clientY - r.top }
}

// --- Keyboard ---------------------------------------------------------------

// Next index for ←/→ (following the reading direction), Home and End; ↑/↓
// too when `vertical`. Undefined for other keys.
export function stepIndex(
  key: string,
  index: number,
  count: number,
  rtl: boolean,
  vertical = false,
): number | undefined {
  const last = Math.max(count - 1, 0)
  const next = Math.min(index + 1, last)
  const prev = Math.max(index - 1, 0)
  switch (key) {
    case 'ArrowRight':
      return rtl ? prev : next
    case 'ArrowLeft':
      return rtl ? next : prev
    case 'ArrowDown':
      return vertical ? next : undefined
    case 'ArrowUp':
      return vertical ? prev : undefined
    case 'Home':
      return 0
    case 'End':
      return last
  }
}

// --- Columns ----------------------------------------------------------------

// A column: the part between `a` and `b` of a capsule — a rounded rectangle
// from `top` to `bottom`, its ends fully round (radius: half its width, or
// half its height when shorter). A lone column is the whole capsule; a
// stack's segments are its slices, so the stack reads as one capsule. Every
// path has the same commands (zero-length where unused), so a column can
// morph when the data changes (CSS `d` transition).
export function columnPath(x: number, width: number, top: number, bottom: number, a: number, b: number): string {
  const y0 = Math.max(Math.min(a, b), top)
  const y1 = Math.min(Math.max(a, b), bottom)
  if (y1 - y0 < 0.01 || width <= 0) return ''
  const r = Math.max(0, Math.min(width / 2, (bottom - top) / 2))
  const capTop = top + r
  const capBottom = bottom - r
  // Inset from the sides at height `y`: inside a cap, the circle's.
  const inset = (y: number) => {
    const d = y < capTop ? capTop - y : y > capBottom ? y - capBottom : 0
    return r - Math.sqrt(Math.max(0, r * r - d * d))
  }
  const left = (y: number) => x + inset(y)
  const right = (y: number) => x + width - inset(y)
  // Where the straight sides start and end, within the slice.
  const p1 = Math.min(Math.max(capTop, y0), y1)
  const p2 = Math.min(Math.max(capBottom, p1), y1)
  const arc = (px: number, py: number) => `A${r} ${r} 0 0 1 ${px} ${py}`
  return (
    `M${left(y0)} ${y0}H${right(y0)}` +
    `${arc(right(p1), p1)}V${p2}${arc(right(y1), y1)}` +
    `H${left(y1)}` +
    `${arc(left(p2), p2)}V${p1}${arc(left(y0), y0)}Z`
  )
}

export type ColumnMark = {
  label: number
  series: number
  value: number | null
  d: string
  x: number
  width: number
  // Value end and baseline end of the drawn column.
  top: number
  bottom: number
}

export type ColumnModel = {
  count: number
  scale: NiceScale
  ticks: { value: number; y: number }[]
  baseline: number
  band: number
  columns: ColumnMark[]
  labelStep: number
}

export function columnModel(input: {
  labels: string[]
  series: { values: (number | null)[] }[]
  stacked?: boolean
  min?: number
  max?: number
  size: Size
}): ColumnModel {
  const { labels, series, stacked, size } = input
  const { width, height, rem } = size
  const n = Math.max(labels.length, 1)

  // Stacks: positive and negative values pile up separately.
  const values: number[] = []
  labels.forEach((_, i) => {
    let pos = 0
    let neg = 0
    series.forEach((s) => {
      const v = s.values[i]
      if (v == null) return
      if (!stacked) values.push(v)
      else if (v >= 0) pos += v
      else neg += v
    })
    if (stacked) values.push(pos, neg)
  })

  const scale = niceScale(values, { min: input.min, max: input.max, count: tickCount(height, rem), zero: true })
  const y = linear([scale.min, scale.max], [height, 0])
  const baseline = y(Math.min(Math.max(0, scale.min), scale.max))
  const band = width / n
  const gap = 0.15 * rem
  const maxWidth = 1.75 * rem
  const groups = stacked ? 1 : Math.max(series.length, 1)
  const colWidth = Math.max(1, Math.min(maxWidth, (band * 0.72 - gap * (groups - 1)) / groups))
  const groupWidth = colWidth * groups + gap * (groups - 1)

  const columns: ColumnMark[] = []
  labels.forEach((_, i) => {
    const start = i * band + (band - groupWidth) / 2
    if (stacked) {
      // Positive and negative values pile up on each side of the baseline;
      // each pile is one capsule, its segments touching.
      let posTotal = 0
      let negTotal = 0
      series.forEach((s) => {
        const v = s.values[i] ?? 0
        if (v > 0) posTotal += v
        else negTotal += v
      })
      let pos = 0
      let neg = 0
      series.forEach((s, j) => {
        const v = s.values[i] ?? null
        const negative = v != null && v < 0
        const from = negative ? neg : pos
        const to = from + (v ?? 0)
        if (negative) neg = to
        else pos = to
        const y0 = y(from)
        const y1 = y(to)
        const end = y(negative ? negTotal : posTotal)
        columns.push({
          label: i,
          series: j,
          value: v,
          d: columnPath(start, colWidth, Math.min(baseline, end), Math.max(baseline, end), y0, y1),
          x: start,
          width: colWidth,
          top: Math.min(y0, y1),
          bottom: Math.max(y0, y1),
        })
      })
    } else {
      series.forEach((s, j) => {
        const v = s.values[i] ?? null
        const x = start + j * (colWidth + gap)
        const y1 = v == null ? baseline : y(Math.min(Math.max(v, scale.min), scale.max))
        columns.push({
          label: i,
          series: j,
          value: v,
          d: columnPath(x, colWidth, Math.min(baseline, y1), Math.max(baseline, y1), baseline, y1),
          x,
          width: colWidth,
          top: Math.min(baseline, y1),
          bottom: Math.max(baseline, y1),
        })
      })
    }
  })

  return {
    count: labels.length,
    scale,
    ticks: scale.ticks.map((value) => ({ value, y: y(value) })),
    baseline,
    band,
    columns,
    labelStep: labelStep(labels, width, rem),
  }
}

// The column under (or nearest to) a pointer at `p`, in plot coordinates.
export function columnAt(model: ColumnModel, p: Point, stacked?: boolean): ColumnMark | undefined {
  const label = Math.min(Math.max(Math.floor(p.x / model.band), 0), model.count - 1)
  const distance = (c: ColumnMark) =>
    stacked ? Math.max(c.top - p.y, 0, p.y - c.bottom) : Math.abs(c.x + c.width / 2 - p.x)
  return model.columns.filter((c) => c.label === label).sort((a, b) => distance(a) - distance(b))[0]
}

// --- Lines ------------------------------------------------------------------

// Monotone cubic tangents (Fritsch–Carlson, as d3's curveMonotoneX): smooth,
// without overshooting the data.
function tangents(points: Point[]): number[] {
  const n = points.length
  const slopes: number[] = []
  for (let i = 0; i < n - 1; i++) {
    const h = points[i + 1].x - points[i].x
    slopes.push(h ? (points[i + 1].y - points[i].y) / h : 0)
  }
  const m: number[] = new Array(n).fill(0)
  for (let i = 1; i < n - 1; i++) {
    const s0 = slopes[i - 1]
    const s1 = slopes[i]
    const h0 = points[i].x - points[i - 1].x
    const h1 = points[i + 1].x - points[i].x
    const p = (s0 * h1 + s1 * h0) / (h0 + h1)
    m[i] = (Math.sign(s0) + Math.sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0
  }
  if (n > 1) {
    m[0] = (3 * slopes[0] - m[1]) / 2
    m[n - 1] = (3 * slopes[n - 2] - m[n - 2]) / 2
  }
  if (n === 2) m[0] = m[1] = slopes[0]
  return m
}

// Path through consecutive points (no M), smooth or straight.
function through(points: Point[], smooth: boolean): string {
  if (!smooth || points.length < 3)
    return points
      .slice(1)
      .map((p) => `L${p.x} ${p.y}`)
      .join('')
  const m = tangents(points)
  let d = ''
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    const h = (b.x - a.x) / 3
    d += `C${a.x + h} ${a.y + m[i] * h} ${b.x - h} ${b.y - m[i + 1] * h} ${b.x} ${b.y}`
  }
  return d
}

// Runs of consecutive non-null points: a null breaks the line.
export function segments(points: (Point | null)[]): Point[][] {
  const runs: Point[][] = [[]]
  points.forEach((p) => (p ? runs.at(-1)!.push(p) : runs.at(-1)!.length && runs.push([])))
  return runs.filter((r) => r.length)
}

export function linePath(points: (Point | null)[], smooth = true): string {
  return segments(points)
    .filter((run) => run.length > 1)
    .map((run) => `M${run[0].x} ${run[0].y}${through(run, smooth)}`)
    .join('')
}

// The line closed down to the baseline `base`.
export function areaPath(points: (Point | null)[], base: number, smooth = true): string {
  return segments(points)
    .filter((run) => run.length > 1)
    .map((run) => `M${run[0].x} ${run[0].y}${through(run, smooth)}V${base}H${run[0].x}Z`)
    .join('')
}

export type LineModel = {
  scale: NiceScale
  ticks: { value: number; y: number }[]
  baseline: number
  xs: number[]
  step: number
  lines: { d: string; area: string; points: (Point | null)[]; isolated: Point[] }[]
  labelStep: number
}

export function lineModel(input: {
  labels: string[]
  series: { values: (number | null)[] }[]
  smooth?: boolean
  area?: boolean
  min?: number
  max?: number
  size: Size
}): LineModel {
  const { labels, series, smooth = true, area, size } = input
  const { width, height, rem } = size
  const values = series.flatMap((s) => s.values.filter((v): v is number => v != null))
  // Areas need the 0 baseline; lines may zoom on their range.
  const scale = niceScale(values, { min: input.min, max: input.max, count: tickCount(height, rem), zero: area })
  const y = linear([scale.min, scale.max], [height, 0])
  // Inset so the end points (and their ring) aren't clipped.
  const inset = 0.5 * rem
  const n = labels.length
  const step = n > 1 ? (width - 2 * inset) / (n - 1) : 0
  const xs = labels.map((_, i) => (n > 1 ? inset + i * step : width / 2))
  const baseline = y(Math.min(Math.max(0, scale.min), scale.max))

  const lines = series.map((s) => {
    const points = labels.map((_, i) => {
      const v = s.values[i]
      return v == null ? null : { x: xs[i], y: y(v) }
    })
    return {
      d: linePath(points, smooth),
      area: area ? areaPath(points, baseline, smooth) : '',
      points,
      // Points without neighbors draw no line: they're shown as dots.
      isolated: segments(points)
        .filter((run) => run.length === 1)
        .map((run) => run[0]),
    }
  })

  return {
    scale,
    ticks: scale.ticks.map((value) => ({ value, y: y(value) })),
    baseline,
    xs,
    step: step || width,
    lines,
    labelStep: labelStep(labels, width, rem),
  }
}

// Index of the label nearest to `x`.
export function nearestIndex(xs: number[], x: number): number {
  let best = 0
  xs.forEach((v, i) => Math.abs(v - x) < Math.abs(xs[best] - x) && (best = i))
  return best
}

// --- Pies & donuts ----------------------------------------------------------

// Angles in radians, clockwise from 12 o'clock; coordinates in the 100 × 100
// viewBox.
const C = 50
const R = 50

const polar = (angle: number, radius: number): Point => ({
  x: C + radius * Math.sin(angle),
  y: C - radius * Math.cos(angle),
})
const pt = (p: Point) => `${tidy(p.x)} ${tidy(p.y)}`

// A slice between angles `a0` and `a1`, from radius `inner` (0: a pie) to
// `outer`, inset by `gap` / 2 + `corner` on every side. It's drawn with a
// `corner` × 2 round-joined stroke in its own color, which grows it back by
// `corner`: rounded corners, and parallel gaps of `gap` between ring slices
// (tapering to the center for a pie).
export function slicePath(a0: number, a1: number, inner: number, outer: number, gap: number, corner: number): string {
  const g = gap / 2 + corner
  const ro = outer - corner
  const ri = inner > 0 ? inner + corner : 0
  const theta = a1 - a0
  const mid = (a0 + a1) / 2

  // A whole ring (a single slice): no gap.
  if (theta >= 2 * Math.PI - 1e-6) {
    const ring = (r: number) =>
      `M${pt(polar(0, r))}A${r} ${r} 0 1 1 ${pt(polar(Math.PI, r))}A${r} ${r} 0 1 1 ${pt(polar(0, r))}Z`
    return ring(ro) + (ri ? ring(ri) : '')
  }

  const dOuter = Math.asin(Math.min(1, g / ro))

  // A pie: the edges converge on the center, so every slice — however thin —
  // reaches it. The tip stops one corner away; the round stroke closes it.
  if (!ri) {
    if (theta - 2 * dOuter <= 0) return `M${pt(polar(mid, corner))}L${pt(polar(mid, ro))}`
    const large = theta - 2 * dOuter > Math.PI ? 1 : 0
    return `M${pt(polar(a0 + dOuter, ro))}A${ro} ${ro} 0 ${large} 1 ${pt(polar(a1 - dOuter, ro))}L${pt(polar(mid, corner))}Z`
  }

  // A ring: parallel gaps. Where the inset edges meet, capped for slices close
  // to a full turn.
  const apex = Math.min(g / Math.max(Math.sin(theta / 2), 1e-6), ro)
  // Too thin for its gaps: a radial stroke (a pill) keeps it visible.
  const thin = theta - 2 * dOuter <= 0 || apex >= ro
  if (thin) return `M${pt(polar(mid, ri || ro * 0.4))}L${pt(polar(mid, ro))}`

  const large = (span: number) => (span > Math.PI ? 1 : 0)
  let d = `M${pt(polar(a0 + dOuter, ro))}A${ro} ${ro} 0 ${large(theta - 2 * dOuter)} 1 ${pt(polar(a1 - dOuter, ro))}`
  const dInner = ri ? Math.asin(Math.min(1, g / ri)) : 0
  if (ri && theta - 2 * dInner > 0 && apex < ri) {
    d += `L${pt(polar(a1 - dInner, ri))}A${ri} ${ri} 0 ${large(theta - 2 * dInner)} 0 ${pt(polar(a0 + dInner, ri))}`
  } else {
    d += `L${pt(polar(mid, Math.max(apex, ri)))}`
  }
  return `${d}Z`
}

export type Slice = {
  index: number
  value: number
  share: number
  d: string
  // Unit vector to the slice's middle, for the hover offset.
  dx: number
  dy: number
  // Tooltip anchor on the pie's side the slice is on, in % of the box, along
  // the inline axis (the SVG is mirrored in RTL).
  anchorX: number
  anchorY: number
  side: 'start' | 'end'
}

// `thickness`: ring thickness as a share of the radius (1: a pie). Slices are
// drawn with a round-joined stroke of `stroke` (see slicePath).
export function pieModel(
  items: { value: number }[],
  thickness = 1,
): { total: number; slices: Slice[]; stroke: number } {
  const values = items.map((i) => Math.max(0, i.value || 0))
  const total = values.reduce((a, b) => a + b, 0)
  const inner = R * (1 - Math.min(Math.max(thickness, 0.05), 1))
  // Gaps and corners in viewBox units: 1 ≈ 0.15rem on a 14rem pie.
  const gap = 1.4
  const corner = 1.2
  let angle = 0
  const slices = values.map((value, index) => {
    const share = total ? value / total : 0
    const a0 = angle
    const a1 = (angle += share * 2 * Math.PI)
    const mid = (a0 + a1) / 2
    const dx = Math.sin(mid)
    const dy = -Math.cos(mid)
    const side: 'start' | 'end' = dx >= 0 ? 'end' : 'start'
    return {
      index,
      value,
      share,
      d: value > 0 ? slicePath(a0, a1, inner, R, values.filter(Boolean).length > 1 ? gap : 0, corner) : '',
      dx,
      dy,
      anchorX: side === 'end' ? 100 : 0,
      anchorY: tidy(C + dy * R * 0.8),
      side,
    }
  })
  return { total, slices, stroke: corner * 2 }
}

// Hover / focus offset of a slice along its middle, in viewBox units.
export const sliceOffset = 2.5
