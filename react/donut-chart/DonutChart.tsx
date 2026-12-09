// A pie with a hole showing the total — or the share of the hovered / focused
// slice. Part-to-whole at a glance (≤ 6 slices reads best). One tab stop:
// arrows move between slices, each showing a Tooltip; the legend lists values
// and shares, a hidden table holds them for screen readers.
import {
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cx } from '../../utils'
import {
  chartColor,
  formatFull,
  formatPercent,
  isRtl,
  pieModel,
  sliceOffset,
  stepIndex,
  type Slice,
} from '../../utils/charts'
import { Tooltip } from '../tooltip/Tooltip'

export type DonutChartItem = {
  label: string
  value: number
  color?: string
}

export type DonutChartProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  items: DonutChartItem[]
  format?: (value: number) => string
  legend?: boolean
  // Ring thickness, as a share of the radius (0–1).
  thickness?: number
  // Under the total, in the center.
  totalLabel?: string
  // Replaces the center's content (total / active share).
  center?: ReactNode
  // Diameter, any CSS length (shrinks to fit).
  size?: string
  // Accessible name of the chart and caption of its data table.
  title?: string
  description?: string
  // Data table headers.
  valueLabel?: string
  shareLabel?: string
}

export function DonutChart({
  items,
  format,
  legend = true,
  thickness = 0.3,
  totalLabel = 'Total',
  center,
  size,
  title = 'Donut chart',
  description,
  valueLabel = 'Value',
  shareLabel = 'Share',
  className,
  ...props
}: DonutChartProps) {
  const uid = useId().replace(/[^\w-]/g, '')
  const figure = useRef<HTMLDivElement>(null)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [active, setActive] = useState<number | null>(null)
  const [keyboard, setKeyboard] = useState(false)

  const model = useMemo(() => pieModel(items, thickness), [items, thickness])
  const colors = items.map((item, i) => chartColor(i, item.color))
  const valueFormat = format ?? formatFull
  const slice = active === null ? undefined : model.slices[active]

  // Kept while the tooltip fades out.
  const [last, setLast] = useState<Slice>()
  if (slice && slice !== last) setLast(slice)
  const tip = slice ?? last

  // Beside the figure, on the slice's side and at its height: the tooltip never
  // covers the pie.
  const anchorStyle: CSSProperties | undefined = slice
    ? { insetInlineStart: `${slice.anchorX}%`, insetBlockStart: `${slice.anchorY}%`, inlineSize: '0', blockSize: '0' }
    : undefined

  const status =
    keyboard && slice ? `${items[slice.index]?.label}: ${valueFormat(slice.value)} (${formatPercent(slice.share)})` : ''

  const onFocus = () => {
    if (!figure.current?.matches(':focus-visible')) return
    setKeyboard(true)
    setActive((a) => a ?? 0)
  }
  const onBlur = () => {
    setKeyboard(false)
    setActive(null)
  }
  const onEnter = (i: number) => {
    setKeyboard(false)
    setActive(i)
  }
  const onLeave = () => {
    if (!keyboard) setActive(null)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (!items.length) return
    if (event.key === 'Escape') {
      if (active !== null) event.preventDefault()
      setActive(null)
      return
    }
    const next = stepIndex(event.key, active ?? 0, items.length, isRtl(figure.current!), true)
    if (next === undefined) return
    event.preventDefault()
    setKeyboard(true)
    setActive(next)
  }

  return (
    <div className={cx('donut-chart', className)} {...props}>
      <div className="donut-chart_body">
        <div
          ref={figure}
          className="donut-chart_figure"
          tabIndex={0}
          role="img"
          aria-label={title}
          aria-describedby={description ? `${uid}-description` : undefined}
          style={{ '--od-donut-chart-size': size, '--od-donut-chart-thickness': thickness } as CSSProperties}
          onFocus={onFocus}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
          onPointerLeave={onLeave}
        >
          <svg className="donut-chart_svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            <g className="donut-chart_slices">
              {model.slices.map((s) =>
                s.d ? (
                  <path
                    key={s.index}
                    className={cx(
                      'donut-chart_slice',
                      active === s.index && 'active',
                      active !== null && active !== s.index && 'dimmed',
                    )}
                    d={s.d}
                    strokeWidth={model.stroke}
                    style={
                      {
                        '--od-donut-chart-color': colors[s.index],
                        translate: active === s.index ? `${s.dx * sliceOffset}px ${s.dy * sliceOffset}px` : undefined,
                      } as CSSProperties
                    }
                    onPointerEnter={() => onEnter(s.index)}
                  />
                ) : null,
              )}
            </g>
          </svg>
          <div className="donut-chart_center">
            {center ?? (
              <>
                <span className="donut-chart_total">
                  {slice ? formatPercent(slice.share) : valueFormat(model.total)}
                </span>
                <span className="donut-chart_total-label">{slice ? items[slice.index]?.label : totalLabel}</span>
              </>
            )}
          </div>
          {anchorStyle && <span key={active} ref={setAnchor} className="donut-chart_anchor" style={anchorStyle} />}
        </div>

        {legend && (
          <ul className="donut-chart_legend" onPointerLeave={onLeave}>
            {items.map((item, i) => (
              <li
                key={i}
                className={cx('donut-chart_legend-item', active !== null && active !== i && 'dimmed')}
                style={{ '--od-donut-chart-color': colors[i] } as CSSProperties}
                onPointerEnter={() => onEnter(i)}
              >
                <span className="donut-chart_swatch" />
                <span className="donut-chart_legend-label">{item.label}</span>
                <span className="donut-chart_legend-value">{valueFormat(item.value)}</span>
                <span className="donut-chart_legend-share">{formatPercent(model.slices[i]?.share ?? 0)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {description && (
        <p id={`${uid}-description`} className="donut-chart_description">
          {description}
        </p>
      )}
      <table className="donut-chart_table">
        <caption>{title}</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">{valueLabel}</th>
            <th scope="col">{shareLabel}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <th scope="row">{item.label}</th>
              <td>{valueFormat(item.value)}</td>
              <td>{formatPercent(model.slices[i]?.share ?? 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="donut-chart_status" aria-live="polite">
        {status}
      </div>

      <Tooltip
        target={slice ? anchor : null}
        open={!!slice}
        placement={slice?.side ?? tip?.side ?? 'end'}
        content={
          tip && (
            <div className="tooltip_item">
              <span className="tooltip_swatch" style={{ '--od-tooltip-swatch': colors[tip.index] } as CSSProperties} />
              <span className="tooltip_label">{items[tip.index]?.label}</span>
              <span className="tooltip_value">
                {valueFormat(tip.value)} ({formatPercent(tip.share)})
              </span>
            </div>
          )
        }
      />
    </div>
  )
}
