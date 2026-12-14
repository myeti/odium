// Table logic shared by the Vue and React implementations: sorting, row keys,
// cell text and selection.

export type SortDirection = 'asc' | 'desc'
export type Sort = { key: string; direction: SortDirection }
type Column = { key: string; format?: (value: any, row: any) => string }
export type RowKey<T> = string | ((row: T) => unknown)

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

const isEmptyValue = (v: unknown) =>
  v == null ||
  v === '' ||
  (typeof v === 'number' && Number.isNaN(v)) ||
  (v instanceof Date && Number.isNaN(v.getTime()))

// Numbers, dates and booleans by value, everything else as text with a
// natural order ("item 2" < "item 10").
export function compareValues(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') return a === b ? 0 : a - b
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b)
  return collator.compare(String(a), String(b))
}

// A sorted copy (the sort is stable). Empty values always come last.
export function sortRows<T>(rows: readonly T[], sort: Sort | null | undefined): T[] {
  if (!sort) return rows.slice()
  const factor = sort.direction === 'desc' ? -1 : 1
  return rows.slice().sort((x, y) => {
    const a = (x as Record<string, unknown>)[sort.key]
    const b = (y as Record<string, unknown>)[sort.key]
    const emptyA = isEmptyValue(a)
    const emptyB = isEmptyValue(b)
    if (emptyA || emptyB) return emptyA === emptyB ? 0 : emptyA ? 1 : -1
    return factor * compareValues(a, b)
  })
}

// Header click: ascending, descending, then unsorted.
export function nextSort(sort: Sort | null | undefined, key: string): Sort | null {
  if (sort?.key !== key) return { key, direction: 'asc' }
  return sort.direction === 'asc' ? { key, direction: 'desc' } : null
}

export function ariaSort(sort: Sort | null | undefined, key: string): 'ascending' | 'descending' | undefined {
  if (sort?.key !== key) return undefined
  return sort.direction === 'asc' ? 'ascending' : 'descending'
}

export function keyOf<T>(row: T, rowKey: RowKey<T>): unknown {
  return typeof rowKey === 'function' ? rowKey(row) : (row as Record<string, unknown>)[rowKey]
}

export function cellValue(row: unknown, column: Column): unknown {
  return (row as Record<string, unknown>)[column.key]
}

export function cellText(row: unknown, column: Column): string {
  const value = cellValue(row, column)
  if (column.format) return column.format(value, row)
  return value == null ? '' : String(value)
}

// Adds or removes `keys` from the selection, keeping the other selected keys
// (e.g. rows of other pages).
export function toggleKeys<K>(selected: readonly K[], keys: readonly K[], checked: boolean): K[] {
  if (!checked) {
    const remove = new Set(keys)
    return selected.filter((k) => !remove.has(k))
  }
  const seen = new Set(selected)
  const added: K[] = []
  for (const k of keys) {
    if (!seen.has(k)) {
      seen.add(k)
      added.push(k)
    }
  }
  return [...selected, ...added]
}
