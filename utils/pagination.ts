// Page list of a pagination: `boundaries` pages at each end, `siblings` pages
// around the current one, and ellipses for the gaps. An ellipsis only replaces
// two pages or more (a single hidden page is shown instead), so the list keeps
// the same length whatever the current page — the buttons don't jump around.
//
//   paginationItems({ page: 6, pages: 20 })  →  [1, 'ellipsis-start', 5, 6, 7, 'ellipsis-end', 20]

export type PaginationItem = number | 'ellipsis-start' | 'ellipsis-end'

export type PaginationOptions = {
  // Current page, from 1.
  page: number
  // Total number of pages.
  pages: number
  // Pages shown on each side of the current one.
  siblings?: number
  // Pages always shown at the start and at the end.
  boundaries?: number
}

const range = (from: number, to: number) => Array.from({ length: Math.max(to - from + 1, 0) }, (_, i) => from + i)

export function paginationItems({ page, pages, siblings = 1, boundaries = 1 }: PaginationOptions): PaginationItem[] {
  const count = Number.isFinite(pages) ? Math.max(Math.floor(pages), 0) : 0
  if (count === 0) return []
  const rawPage = Number.isFinite(page) ? Math.round(page) : 1
  const current = Math.min(Math.max(rawPage, 1), count)
  const edge = Number.isFinite(boundaries) ? Math.max(Math.floor(boundaries), 0) : 1
  const around = Number.isFinite(siblings) ? Math.max(Math.floor(siblings), 0) : 1

  // Everything fits: boundaries + 2 ellipses + the current page and its siblings.
  if (count <= 2 * edge + 2 * around + 3) return range(1, count)

  const start = range(1, edge)
  const end = range(count - edge + 1, count)
  // The window around the current page, kept at a constant size near the ends.
  const from = Math.max(Math.min(current - around, count - edge - 2 * around - 1), edge + 2)
  const to = Math.min(Math.max(current + around, edge + 2 * around + 2), count - edge - 1)

  return [
    ...start,
    // A gap of one page shows that page rather than an ellipsis.
    from > edge + 2 ? ('ellipsis-start' as const) : edge + 1,
    ...range(from, to),
    to < count - edge - 1 ? ('ellipsis-end' as const) : count - edge,
    ...end,
  ]
}
