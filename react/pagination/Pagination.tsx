// Page navigation: first / previous / pages with ellipses / next / last, as
// Buttons. The page list comes from utils/pagination (shared with Vue).
// Unavailable buttons are `aria-disabled` rather than disabled, so the focus
// stays on them (e.g. on "Next" after reaching the last page).
import type { ComponentPropsWithRef } from 'react'
import { cx } from '../../utils'
import { paginationItems } from '../../utils/pagination'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'
import { Button } from '../button/Button'

export type PaginationProps = ComponentPropsWithRef<'nav'> & {
  // Current page, from 1.
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  // Total number of pages.
  pages: number
  // Pages shown on each side of the current one.
  siblings?: number
  // Pages always shown at the start and at the end.
  boundaries?: number
  small?: boolean
  // Accessible names.
  label?: string
  firstLabel?: string
  previousLabel?: string
  nextLabel?: string
  lastLabel?: string
  pageLabel?: (page: number) => string
}

const chevron = (name: 'chevronsLeft' | 'chevronLeft' | 'chevronRight' | 'chevronsRight') => (
  <span className="pagination_chevron">
    <Icon name={name} />
  </span>
)

export function Pagination({
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  pages,
  siblings = 1,
  boundaries = 1,
  small,
  label = 'Pagination',
  firstLabel = 'First page',
  previousLabel = 'Previous page',
  nextLabel = 'Next page',
  lastLabel = 'Last page',
  pageLabel = (page) => `Page ${page}`,
  className,
  ...props
}: PaginationProps) {
  const [page, setPage] = useControllable(pageProp, defaultPage, onPageChange)
  const count = Math.max(Math.floor(pages), 0)
  const current = Math.min(Math.max(page, 1), Math.max(count, 1))
  const items = paginationItems({ page: current, pages: count, siblings, boundaries })
  const atStart = current <= 1
  const atEnd = current >= count

  const go = (target: number) => {
    if (target >= 1 && target <= count && target !== current) setPage(target)
  }

  return (
    <nav className={cx('pagination', small && 'small', className)} aria-label={label} {...props}>
      <ul className="pagination_list">
        <li>
          <Button
            className="pagination_button"
            soft
            small={small}
            aria-label={firstLabel}
            aria-disabled={atStart || undefined}
            onClick={() => go(1)}
            iconLeft={chevron('chevronsLeft')}
          />
        </li>
        <li>
          <Button
            className="pagination_button"
            soft
            small={small}
            aria-label={previousLabel}
            aria-disabled={atStart || undefined}
            onClick={() => go(current - 1)}
            iconLeft={chevron('chevronLeft')}
          />
        </li>
        {items.map((item) => (
          <li key={item}>
            {typeof item === 'string' ? (
              <span className="pagination_ellipsis">…</span>
            ) : (
              <Button
                className="pagination_button"
                main={item === current}
                plain={item === current}
                soft={item !== current}
                small={small}
                aria-label={pageLabel(item)}
                aria-current={item === current ? 'page' : undefined}
                onClick={() => go(item)}
              >
                {item}
              </Button>
            )}
          </li>
        ))}
        <li>
          <Button
            className="pagination_button"
            soft
            small={small}
            aria-label={nextLabel}
            aria-disabled={atEnd || undefined}
            onClick={() => go(current + 1)}
            iconLeft={chevron('chevronRight')}
          />
        </li>
        <li>
          <Button
            className="pagination_button"
            soft
            small={small}
            aria-label={lastLabel}
            aria-disabled={atEnd || undefined}
            onClick={() => go(count)}
            iconLeft={chevron('chevronsRight')}
          />
        </li>
      </ul>
    </nav>
  )
}
