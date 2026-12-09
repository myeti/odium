// An item of a <Dropdown>: a `menuitem` button, a link with `to`, or a
// `menuitemcheckbox` / `menuitemradio` with `type` (then `checked`). Activating
// it calls `onSelect` and closes the menu — except checkable items, which keep
// it open to toggle several. Disabled items stay focusable (APG).
import { useContext, type ComponentPropsWithRef, type ElementType, type MouseEvent, type ReactNode } from 'react'
import { cx } from '../../utils'
import { Icon } from '../_internal/Icon'
import { Link } from '../_internal/Link'
import { Media } from '../_internal/Media'
import { DropdownContext } from '../dropdown/context'
import { useMainMenu } from '../main-menu/context'

export type DropdownItemProps = Omit<ComponentPropsWithRef<'button'>, 'onSelect' | 'type'> & {
  // Image URL or node (e.g. an icon component).
  icon?: ReactNode
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
  // Shortcut text on the inline-end (e.g. "⌘K").
  hint?: string
  danger?: boolean
  disabled?: boolean
  // Checkable item; shows a check mark when `checked`.
  type?: 'checkbox' | 'radio'
  checked?: boolean
  onSelect?: (event: MouseEvent<HTMLElement>) => void
}

export function DropdownItem({
  icon,
  to,
  linkAs,
  hint,
  danger,
  disabled,
  type,
  checked,
  onSelect,
  onClick,
  className,
  children,
  ...props
}: DropdownItemProps) {
  const dropdown = useContext(DropdownContext)
  const menu = useMainMenu()

  const click = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (disabled) return event.preventDefault()
    onSelect?.(event)
    if (!type) dropdown?.close()
  }

  return (
    // A disabled link has no route: it renders as a button.
    <Link
      to={disabled ? undefined : to}
      as={linkAs ?? menu.linkAs}
      fallback="button"
      className={cx('dropdown_item', danger && 'danger', disabled && 'disabled', className)}
      role={type ? `menuitem${type}` : 'menuitem'}
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      aria-checked={type ? !!checked : undefined}
      {...(props as object)}
      onClick={click as never}
    >
      {(icon || type) && (
        <span className="dropdown_icon">{type ? checked && <Icon name="check" /> : <Media src={icon} />}</span>
      )}
      <span className="dropdown_text">{children}</span>
      {hint && <span className="dropdown_hint">{hint}</span>}
    </Link>
  )
}
