// The page's title row. Below `tablet`, after a MainMenu, it starts with the
// button opening the menu's drawer. `right` holds the page's actions (their
// own row on phones); `end`, the app's tools (search, notifications), always
// on the title's row.
import { useSyncExternalStore, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx, mainMenuDrawer } from '../../utils'
import { Icon } from '../_internal/Icon'
import { Button } from '../button/Button'
import { Heading } from '../heading/Heading'

export type PageHeaderProps = Omit<ComponentPropsWithRef<'header'>, 'title'> & {
  title?: string
  subtitle?: string
  left?: ReactNode
  center?: ReactNode
  right?: ReactNode
  end?: ReactNode
  // Accessible name of the button opening the MainMenu's drawer.
  menuLabel?: string
}

export function PageHeader({
  title,
  subtitle,
  left,
  center,
  right,
  end,
  menuLabel = 'Menu',
  className,
  ...props
}: PageHeaderProps) {
  const drawer = useSyncExternalStore(mainMenuDrawer.subscribe, mainMenuDrawer.get, mainMenuDrawer.initial)
  return (
    <header className={cx('page-header', className)} {...props}>
      <Button
        className="page-header_menu"
        soft
        aria-label={menuLabel}
        aria-expanded={drawer.open}
        aria-controls={drawer.id ?? undefined}
        iconLeft={<Icon name="menu" />}
        onClick={(event) => mainMenuDrawer.toggle(event.currentTarget)}
      />
      <Heading level={1} title={title} subtitle={subtitle} left={left} center={center} right={right} />
      {end && <div className="page-header_end">{end}</div>}
    </header>
  )
}
