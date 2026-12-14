// Vertical columns, grouped side by side or stacked. Geometry is computed in
// px from the plot's measured size (utils/charts), text is HTML. One tab stop:
// arrows move between columns, each showing a Tooltip; a hidden table holds
// all the values for screen readers.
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
  columnAt,
  columnModel,
  formatCompact,
  formatFull,
  isRtl,
  observeSize,
  pointerIn,
  stepIndex,
  type ColumnMark,
  type Size,
} from '../../utils/charts'
import { Tooltip } from '../tooltip/Tooltip'

export type ColumnChartSeries = {
  name: string
  // One value per label; null: no data.
  values: (number | null)[]
  color?: string
  tone?: 'main' | 'danger' | 'warn' | 'success' | 'invert'
}

export type ColumnChartProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  labels: string[]
  series: ColumnChartSeries[]
  stacked?: boolean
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

export function ColumnChart({
  labels,
  series,
  stacked,
  format,
  height,
  legend,
  grid = true,
  min,
  max,
  title = 'Column chart',
  description,
  className,
  ...props
}: ColumnChartProps) {
  const uid = useId().replace(/[^\w-]/g, '')
  const plot = useRef<HTMLDivElement>(null)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [size, setSize] = useState<Size>()
  const [active, setActive] = useState<{ label: number; series: number } | null>(null)
  const [keyboard, setKeyboard] = useState(false)
  const [highlight, setHighlight] = useState<number | null>(null)

  useLayoutEffect(() => observeSize(plot.current!, setSize), [])

  const model = useMemo(
    () => (size?.width ? columnModel({ labels, series, stacked, min, max, size }) : undefined),
    [labels, series, stacked, min, max, size],
  )
  const colors = series.map((s, i) => chartColor(i, s.color, s.tone))
  const showLegend = legend ?? series.length > 1
  const axisFormat = format ?? formatCompact
  const valueFormat = (v: number | null) => (v == null ? '—' : (format ?? formatFull)(v))

  const mark = active ? model?.columns.find((c) => c.label === active.label && c.series === active.series) : undefined
  // Kept while the tooltip fades out.
  const [last, setLast] = useState<ColumnMark>()
  if (mark && mark !== last) setLast(mark)
  const tip = mark ?? last
  const dimmed = (label: number, s: number) =>
    (!!mark && (mark.label !== label || mark.series !== s)) || (highlight !== null && highlight !== s)

  // The tooltip sits beside the label's band, at the column's value end, so it
  // never covers the pointer.
  const anchorStyle: CSSProperties | undefined =
    model && mark && size
      ? {
          insetInlineStart: pct(mark.label * model.band, size.width),
          insetBlockStart: pct(mark.top, size.height),
          inlineSize: pct(model.band, size.width),
          blockSize: '0',
        }
      : undefined

  const columnsByLabel = useMemo(() => {
    const groups = labels.map(() => [] as NonNullable<typeof model>['columns'])
    if (model) {
      for (const column of model.columns) groups[column.label]?.push(column)
    }
    return groups
  }, [labels, model])

  const status =
    keyboard && mark ? `${labels[mark.label]}, ${series[mark.series]?.name}: ${valueFormat(mark.value)}` : ''

  const onFocus = () => {
    if (!plot.current?.matches(':focus-visible') || !labels.length || !series.length) return
    setKeyboard(true)
    setActive((a) => a ?? { label: 0, series: 0 })
  }
  const onBlur = () => {
    setKeyboard(false)
    setActive(null)
    setHighlight(null)
  }
  const onPointer = (event: PointerEvent) => {
    if (!model || !plot.current) return
    setKeyboard(false)
    const c = columnAt(model, pointerIn(plot.current, event), stacked)
    const next = c ? { label: c.label, series: c.series } : null
    setActive((prev) => (prev?.label === next?.label && prev?.series === next?.series ? prev : next))
  }
  const onLeave = () => {
    if (!keyboard) setActive(null)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (!model || !labels.length || !series.length) return
    if (event.key === 'Escape') {
      if (active) event.preventDefault()
      setActive(null)
      return
    }
    let { label, series: s } = active ?? { label: 0, series: 0 }
    if (event.key === 'ArrowUp') s = Math.min(s + 1, series.length - 1)
    else if (event.key === 'ArrowDown') s = Math.max(s - 1, 0)
    else {
      const next = stepIndex(event.key, label, labels.length, isRtl(plot.current!))
      if (next === undefined) return
      label = next
    }
    event.preventDefault()
    setKeyboard(true)
    setActive({ label, series: s })
  }

  return (
    <div className={cx('column-chart', stacked && 'stacked', className)} {...props}>
      <div
        className="column-chart_chart"
        style={height ? ({ '--od-column-chart-height': height } as CSSProperties) : undefined}
      >
        <div className="column-chart_ticks" aria-hidden="true">
          {model &&
            size &&
            model.ticks.map((tick) => (
              <span
                key={tick.value}
                className="column-chart_tick"
                style={{ insetBlockStart: pct(tick.y, size.height) }}
              >
                {axisFormat(tick.value)}
              </span>
            ))}
        </div>
        <div
          ref={plot}
          className="column-chart_plot"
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
              className="column-chart_svg"
              viewBox={`0 0 ${size.width} ${size.height}`}
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                {colors.map((color, i) => (
                  <linearGradient key={i} id={`${uid}-${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: color }} />
                    <stop offset="1" style={{ stopColor: color, stopOpacity: 0.55 }} />
                  </linearGradient>
                ))}
              </defs>
              <rect
                className={cx('column-chart_band', !!mark && 'active')}
                x={(mark?.label ?? 0) * model.band}
                y="0"
                width={model.band}
                height={size.height}
                rx={size.rem * 0.375}
              />
              {/* No line along the plot's bottom edge: the columns stand on it. */}
              {model.ticks.map(
                (tick) =>
                  (grid || tick.y === model.baseline) &&
                  Math.abs(tick.y - size.height) >= 0.5 && (
                    <line
                      key={tick.value}
                      className={cx('column-chart_gridline', tick.y === model.baseline && 'zero')}
                      x1="0"
                      x2={size.width}
                      y1={tick.y}
                      y2={tick.y}
                    />
                  ),
              )}
              {labels.map((_, i) => (
                <g
                  key={i}
                  className="column-chart_group"
                  style={{ '--od-column-chart-index': i, transformOrigin: `0 ${model.baseline}px` } as CSSProperties}
                >
                  {columnsByLabel[i].map((column) =>
                    column.d ? (
                      <path
                        key={column.series}
                        className={cx('column-chart_column', dimmed(column.label, column.series) && 'dimmed')}
                        d={column.d}
                        fill={`url(#${uid}-${column.series})`}
                        style={{ '--od-column-chart-color': colors[column.series] } as CSSProperties}
                      />
                    ) : null,
                  )}
                </g>
              ))}
            </svg>
          )}
          {anchorStyle && (
            <span
              key={`${mark?.label}-${mark?.series}`}
              ref={setAnchor}
              className="column-chart_anchor"
              style={anchorStyle}
            />
          )}
        </div>
        <div className="column-chart_labels" aria-hidden="true">
          {model &&
            size &&
            labels.map(
              (label, i) =>
                i % model.labelStep === 0 && (
                  <span
                    key={i}
                    className="column-chart_label"
                    style={{ insetInlineStart: pct((i + 0.5) * model.band, size.width) }}
                  >
                    {label}
                  </span>
                ),
            )}
        </div>
      </div>

      {showLegend && (
        <ul className="column-chart_legend">
          {series.map((s, i) => (
            <li
              key={i}
              className={cx('column-chart_legend-item', highlight !== null && highlight !== i && 'dimmed')}
              style={{ '--od-column-chart-color': colors[i] } as CSSProperties}
              onPointerEnter={() => setHighlight(i)}
              onPointerLeave={() => setHighlight(null)}
            >
              <span className="column-chart_swatch" />
              {s.name}
            </li>
          ))}
        </ul>
      )}

      {description && (
        <p id={`${uid}-description`} className="column-chart_description">
          {description}
        </p>
      )}
      <table className="column-chart_table">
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
                <td key={j}>{valueFormat(s.values[i] ?? null)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="column-chart_status" aria-live="polite">
        {status}
      </div>

      <Tooltip
        target={mark ? anchor : null}
        open={!!mark}
        placement="end"
        content={
          tip && (
            <>
              <div className="tooltip_title">{labels[tip.label]}</div>
              <div className="tooltip_item">
                <span
                  className="tooltip_swatch"
                  style={{ '--od-tooltip-swatch': colors[tip.series] } as CSSProperties}
                />
                <span className="tooltip_label">{series[tip.series]?.name}</span>
                <span className="tooltip_value">{valueFormat(tip.value)}</span>
              </div>
            </>
          )
        }
      />
    </div>
  )
}
