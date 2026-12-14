// A native <table>: sortable headers, row selection, sticky header, empty and
// loading states. Cells are customized with `renderCell` or a column's `render`.
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ReactNode,
} from 'react'
import { cx } from '../../utils'
import { ariaSort, cellText, cellValue, keyOf, nextSort, sortRows, toggleKeys } from '../../utils/table'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'

export type TableSort = { key: string; direction: 'asc' | 'desc' }

export type TableColumn<T = any> = {
  // Property of the row shown in the column.
  key: string
  label: string
  align?: 'start' | 'end' | 'center'
  // Numbers: aligned to the end unless `align` says otherwise.
  numeric?: boolean
  sortable?: boolean
  // Any CSS length, e.g. '8rem' or '20%'.
  width?: string
  format?: (value: any, row: T) => string
  // Cell content; takes precedence over `renderCell`.
  render?: (row: T, value: any) => ReactNode
}

export type TableProps<T extends Record<string, any> = Record<string, any>, K = unknown> = Omit<
  ComponentPropsWithRef<'div'>,
  'children'
> & {
  columns: TableColumn<T>[]
  rows: T[]
  // Property holding a unique key, or a function returning it.
  rowKey?: string | ((row: T) => K)
  caption?: string
  // Keeps the caption for assistive technology only.
  hideCaption?: boolean
  sort?: TableSort | null
  defaultSort?: TableSort | null
  onSortChange?: (sort: TableSort | null) => void
  selectable?: boolean
  selected?: K[]
  defaultSelected?: K[]
  onSelectedChange?: (selected: K[]) => void
  striped?: boolean
  // Takes the remaining height of a column (a filled Panel, a screen page)
  // and scrolls inside it, its header sticky.
  fill?: boolean
  compact?: boolean
  // Header stays visible while the table scrolls (see --od-table-max-height).
  sticky?: boolean
  loading?: boolean
  // Rows are already sorted (e.g. by the server): only the headers reflect `sort`.
  manualSort?: boolean
  // Cell content for any column; return undefined for the default text.
  renderCell?: (key: string, row: T, value: any) => ReactNode
  // Replaces `emptyLabel`.
  empty?: ReactNode
  emptyLabel?: string
  loadingLabel?: string
  selectAllLabel?: string
  // Prefix of each row checkbox's label, followed by the first column's text.
  selectRowLabel?: string
  // Name of the scroll area when there's no caption.
  scrollLabel?: string
}

export function Table<T extends Record<string, any>, K = unknown>({
  columns,
  rows,
  rowKey = 'id',
  caption,
  hideCaption,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  selectable,
  selected: selectedProp,
  defaultSelected = [],
  onSelectedChange,
  striped,
  compact,
  sticky,
  fill,
  loading,
  manualSort,
  renderCell,
  empty,
  emptyLabel = 'No data',
  loadingLabel = 'Loading…',
  selectAllLabel = 'Select all rows',
  selectRowLabel = 'Select',
  scrollLabel = 'Table',
  className,
  ...props
}: TableProps<T, K>) {
  const [sort, setSort] = useControllable<TableSort | null>(sortProp, defaultSort, onSortChange)
  const [selected, setSelected] = useControllable<K[]>(selectedProp, defaultSelected, onSelectedChange)
  const captionId = `${useId()}-caption`

  const shownRows = useMemo(() => (manualSort ? rows : sortRows(rows, sort)), [manualSort, rows, sort])
  const key = useCallback((row: T) => keyOf(row, rowKey) as K, [rowKey])
  const keys = useMemo(() => rows.map(key), [rows, key])
  const selectedSet = useMemo(() => new Set(selected), [selected])
  const count = useMemo(() => keys.filter((k) => selectedSet.has(k)).length, [keys, selectedSet])
  const all = count > 0 && count === keys.length
  const some = count > 0 && !all
  const selectAllRef = useCallback(
    (el: HTMLInputElement | null) => {
      if (el) el.indeterminate = some
    },
    [some],
  )
  const rowLabel = (row: T) => `${selectRowLabel} ${columns[0] ? cellText(row, columns[0]) : ''}`.trim()

  const sortIcon = (column: TableColumn<T>) =>
    sort?.key !== column.key ? 'sort' : sort.direction === 'asc' ? 'sortUp' : 'sortDown'

  const content = (row: T, column: TableColumn<T>) => {
    const value = cellValue(row, column)
    const custom = column.render ? column.render(row, value) : renderCell?.(column.key, row, value)
    return custom !== undefined ? custom : cellText(row, column)
  }

  // The scroll area is a focusable, named region only when it actually
  // scrolls: keyboard users can then scroll it, without an extra tab stop
  // (and landmark) for every table.
  const scroll = useRef<HTMLDivElement>(null)
  const [scrollable, setScrollable] = useState(false)

  useEffect(() => {
    const el = scroll.current!
    const update = () => setScrollable(el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
    const observer = new ResizeObserver(update)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={cx(
        'table',
        striped && 'striped',
        compact && 'compact',
        sticky && 'sticky',
        fill && 'fill',
        loading && 'loading',
        className,
      )}
      {...props}
    >
      <div
        ref={scroll}
        className="table_scroll"
        {...(scrollable && {
          role: 'region',
          tabIndex: 0,
          'aria-labelledby': caption ? captionId : undefined,
          'aria-label': caption ? undefined : scrollLabel,
        })}
      >
        <table className="table_table" aria-busy={loading || undefined}>
          {caption && (
            <caption id={captionId} className={cx('table_caption', hideCaption && 'hidden')}>
              {caption}
            </caption>
          )}
          <thead>
            <tr>
              {selectable && (
                <th className="table_header check" scope="col">
                  <input
                    ref={selectAllRef}
                    className="table_checkbox"
                    type="checkbox"
                    checked={all}
                    disabled={!rows.length}
                    aria-label={selectAllLabel}
                    onChange={(e) => setSelected(toggleKeys(selected, keys, e.target.checked))}
                  />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cx('table_header', column.align, column.numeric && 'numeric')}
                  scope="col"
                  style={column.width ? { inlineSize: column.width } : undefined}
                  aria-sort={column.sortable ? ariaSort(sort, column.key) : undefined}
                >
                  {column.sortable ? (
                    <button className="table_sort" type="button" onClick={() => setSort(nextSort(sort, column.key))}>
                      {column.label}
                      <span className="table_sort-icon">
                        <Icon name={sortIcon(column)} />
                      </span>
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shownRows.map((row) => {
              const k = key(row)
              const checked = selectedSet.has(k)
              return (
                <tr key={String(k)} className={cx('table_row', selectable && checked && 'selected')}>
                  {selectable && (
                    <td className="table_cell check">
                      <input
                        className="table_checkbox"
                        type="checkbox"
                        checked={checked}
                        aria-label={rowLabel(row)}
                        onChange={(e) => setSelected(toggleKeys(selected, [k], e.target.checked))}
                      />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td key={column.key} className={cx('table_cell', column.align, column.numeric && 'numeric')}>
                      {content(row, column)}
                    </td>
                  ))}
                </tr>
              )
            })}
            {!rows.length && (
              <tr>
                {/* While loading, the empty row only gives the spinner some room. */}
                <td className="table_empty" colSpan={columns.length + (selectable ? 1 : 0)}>
                  {!loading && (empty ?? emptyLabel)}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {loading && (
        <div className="table_overlay">
          <Icon name="spinner" />
        </div>
      )}
      <span className="table_status" role="status">
        {loading ? loadingLabel : ''}
      </span>
    </div>
  )
}
