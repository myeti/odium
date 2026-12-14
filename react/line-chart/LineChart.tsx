// One or several lines over categories (dates…). Geometry is computed in px
// from the plot's measured size (utils/charts), text is HTML. One tab stop:
// ←/→ move a crosshair between labels, the Tooltip lists every series; ↑/↓
// highlight a series. A hidden table holds all the values for screen readers.
import {
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { cx } from '../../utils'
import {
  chartColor,
  formatCompact,
  formatFull,
  isRtl,
  lineModel,
  nearestIndex,
  observeSize,
  pointerIn,
  stepIndex,
  type Size,
} from '../../utils/charts'
import { Tooltip } from '../tooltip/Tooltip'

export type LineChartSeries = {
  name: string
  // One value per label; null: no data (breaks the line).
  values: (number | null)[]
  color?: string
  tone?: 'main' | 'danger' | 'warn' | 'success' | 'invert'
}

export type LineChartProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  labels: string[]
  series: LineChartSeries[]
  curve?: 'smooth' | 'linear'
  // Fill under each line, fading out.
  area?: boolean
  format?: (value: number) => string
  // Plot + category axis, any CSS length.
  height?: string
  // Default: shown with more than one series.
  legend?: boolean
  grid?: boolean
  min?: number
  max?: number
  // Accessible name of the chart and caption of its data table.
  title?: string
  description?: string
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`

export function LineChart({
  labels,
  series,
  curve = 'smooth',
  area,
  format,
  height,
  legend,
  grid = true,
  min,
  max,
  title = 'Line chart',
  description,
  className,
  ...props
}: LineChartProps) {
  const uid = useId().replace(/[^\w-]/g, '')
  const plot = useRef<HTMLDivElement>(null)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [size, setSize] = useState<Size>()
  const [active, setActive] = useState<number | null>(null)
  const [keyboard, setKeyboard] = useState(false)
  const [highlight, setHighlight] = useState<number | null>(null)

  useLayoutEffect(() => observeSize(plot.current!, setSize), [])

  const model = useMemo(
    () => (size?.width ? lineModel({ labels, series, smooth: curve === 'smooth', area, min, max, size }) : undefined),
    [labels, series, curve, area, min, max, size],
  )
  const colors = series.map((s, i) => chartColor(i, s.color, s.tone))
  const showLegend = legend ?? series.length > 1
  const axisFormat = format ?? formatCompact
  const valueFormat = (v: number | null | undefined) => (v == null ? '—' : (format ?? formatFull)(v))
  const safeActive = active !== null && active < labels.length ? active : null
  const safeHighlight = highlight !== null && highlight < series.length ? highlight : null
  const dimmed = (i: number) => safeHighlight !== null && safeHighlight !== i

  // Kept while the tooltip fades out.
  const [last, setLast] = useState<number | null>(null)
  if (safeActive !== null && safeActive !== last) setLast(safeActive)
  const tip = safeActive ?? (last !== null && last < labels.length ? last : null)

  // The tooltip sits beside the label's band (between its neighbors), level
  // with its points, so it never covers the pointer.
  let anchorStyle: CSSProperties | undefined
  if (model && safeActive !== null && size) {
    const ys = model.lines.map((l) => l.points[safeActive]?.y).filter((y): y is number => y !== undefined)
    const top = ys.length ? Math.min(...ys) : 0
    const bottom = ys.length ? Math.max(...ys) : size.height
    anchorStyle = {
      insetInlineStart: pct(model.xs[safeActive] - model.step / 2, size.width),
      insetBlockStart: pct(top, size.height),
      inlineSize: pct(model.step, size.width),
      blockSize: pct(bottom - top, size.height),
    }
  }

  const status =
    keyboard && safeActive !== null
      ? `${labels[safeActive]}, ${series
          .flatMap((s, j) =>
            safeHighlight === null || safeHighlight === j ? [`${s.name}: ${valueFormat(s.values[safeActive])}`] : [],
          )
          .join(', ')}`
      : ''

  const onFocus = () => {
    if (!plot.current?.matches(':focus-visible') || !labels.length) return
    setKeyboard(true)
    setActive((a) => a ?? 0)
  }
  const onBlur = () => {
    setKeyboard(false)
    setActive(null)
    setHighlight(null)
  }
  const onPointer = (event: PointerEvent) => {
    if (!model || !plot.current || !labels.length) return
    setKeyboard(false)
    const next = nearestIndex(model.xs, pointerIn(plot.current, event).x)
    setActive(next >= 0 ? next : null)
  }
  const onLeave = () => {
    if (!keyboard) setActive(null)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (!model || !labels.length) return
    if (event.key === 'Escape') {
      if (safeActive !== null) event.preventDefault()
      setActive(null)
      return
    }
    let index = safeActive ?? 0
    let h = safeHighlight
    const count = series.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (!count) return
      h =
        event.key === 'ArrowUp'
          ? h === null
            ? 0
            : Math.min(h + 1, count - 1)
          : h === null
            ? count - 1
            : Math.max(h - 1, 0)
    } else {
      const next = stepIndex(event.key, index, labels.length, isRtl(plot.current!))
      if (next === undefined) return
      index = next
    }
    event.preventDefault()
    setKeyboard(true)
    setActive(index)
    setHighlight(h)
  }

  return (
    <div className={cx('line-chart', area && 'area', className)} {...props}>
      <div
        className="line-chart_chart"
        style={height ? ({ '--od-line-chart-height': height } as CSSProperties) : undefined}
      >
        <div className="line-chart_ticks" aria-hidden="true">
          {model &&
            size &&
            model.ticks.map((tick) => (
              <span key={tick.value} className="line-chart_tick" style={{ insetBlockStart: pct(tick.y, size.height) }}>
                {axisFormat(tick.value)}
              </span>
            ))}
        </div>
        <div
          ref={plot}
          className="line-chart_plot"
          tabIndex={0}
          role="img"
          aria-label={title}
          aria-describedby={description ? `${uid}-description` : undefined}
          onFocus={onFocus}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
          onPointerMove={onPointer}
          onPointerDown={onPointer}
          onPointerLeave={onLeave}
        >
          {model && size && (
            <svg
              className="line-chart_svg"
              viewBox={`0 0 ${size.width} ${size.height}`}
              aria-hidden="true"
              focusable="false"
            >
              {area && (
                <defs>
                  {colors.map((color, i) => (
                    <linearGradient key={i} id={`${uid}-${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" style={{ stopColor: color, stopOpacity: 0.28 }} />
                      <stop offset="1" style={{ stopColor: color, stopOpacity: 0 }} />
                    </linearGradient>
                  ))}
                </defs>
              )}
              {model.ticks.map(
                (tick) =>
                  (grid || tick.y === model.baseline) && (
                    <line
                      key={tick.value}
                      className={cx('line-chart_gridline', tick.y === model.baseline && 'zero')}
                      x1="0"
                      x2={size.width}
                      y1={tick.y}
                      y2={tick.y}
                    />
                  ),
              )}
              {area &&
                model.lines.map((line, i) =>
                  line.area ? (
                    <path
                      key={i}
                      className={cx('line-chart_area', dimmed(i) && 'dimmed')}
                      d={line.area}
                      fill={`url(#${uid}-${i})`}
                    />
                  ) : null,
                )}
              {active !== null && (
                <line
                  className="line-chart_crosshair"
                  x1="0"
                  x2="0"
                  y1="0"
                  y2={size.height}
                  style={{ translate: `${model.xs[active]}px 0` }}
                />
              )}
              {model.lines.map((line, i) => (
                <g key={i} style={{ '--od-line-chart-color': colors[i] } as CSSProperties}>
                  {line.d ? (
                    <path className={cx('line-chart_line', dimmed(i) && 'dimmed')} d={line.d} pathLength={1} />
                  ) : null}
                  {line.isolated.map((dot, j) => (
                    <circle
                      key={j}
                      className={cx('line-chart_dot', dimmed(i) && 'dimmed')}
                      cx={dot.x}
                      cy={dot.y}
                      r={size.rem * 0.3}
                    />
                  ))}
                </g>
              ))}
              {active !== null &&
                model.lines.map((line, i) => {
                  const p = line.points[active]
                  return p ? (
                    <circle
                      key={i}
                      className={cx('line-chart_point', dimmed(i) && 'dimmed', highlight === i && 'active')}
                      style={{ '--od-line-chart-color': colors[i], translate: `${p.x}px ${p.y}px` } as CSSProperties}
                      r={size.rem * 0.3}
                    />
                  ) : null
                })}
            </svg>
          )}
          {anchorStyle && <span key={active} ref={setAnchor} className="line-chart_anchor" style={anchorStyle} />}
        </div>
        <div className="line-chart_labels" aria-hidden="true">
          {model &&
            size &&
            labels.map(
              (label, i) =>
                i % model.labelStep === 0 && (
                  <span
                    key={i}
                    className={cx(
                      'line-chart_label',
                      labels.length > 1 && i === 0 && 'start',
                      labels.length > 1 && i === labels.length - 1 && 'end',
                    )}
                    style={{ insetInlineStart: pct(model.xs[i], size.width) }}
                  >
                    {label}
                  </span>
                ),
            )}
        </div>
      </div>

      {showLegend && (
        <ul className="line-chart_legend">
          {series.map((s, i) => (
            <li
              key={i}
              className={cx('line-chart_legend-item', dimmed(i) && 'dimmed')}
              style={{ '--od-line-chart-color': colors[i] } as CSSProperties}
              onPointerEnter={() => setHighlight(i)}
              onPointerLeave={() => setHighlight(null)}
            >
              <span className="line-chart_swatch" />
              {s.name}
            </li>
          ))}
        </ul>
      )}

      {description && (
        <p id={`${uid}-description`} className="line-chart_description">
          {description}
        </p>
      )}
      <table className="line-chart_table">
        <caption>{title}</caption>
        <thead>
          <tr>
            <td />
            {series.map((s, i) => (
              <th key={i} scope="col">
                {s.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((label, i) => (
            <tr key={i}>
              <th scope="row">{label}</th>
              {series.map((s, j) => (
                <td key={j}>{valueFormat(s.values[i])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="line-chart_status" aria-live="polite">
        {keyboard ? status : ''}
      </div>

      <Tooltip
        target={active !== null ? anchor : null}
        open={active !== null}
        placement="end"
        content={
          tip !== null && (
            <>
              <div className="tooltip_title">{labels[tip]}</div>
              {series.map((s, i) => (
                <div key={i} className="tooltip_item">
                  <span className="tooltip_swatch" style={{ '--od-tooltip-swatch': colors[i] } as CSSProperties} />
                  <span className="tooltip_label">{s.name}</span>
                  <span className="tooltip_value">{valueFormat(s.values[tip])}</span>
                </div>
              ))}
            </>
          )
        }
      />
    </div>
  )
}
