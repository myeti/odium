import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx, toneClasses, type ToneProps } from '../../utils'
import { Icon } from '../_internal/Icon'
import { Media } from '../_internal/Media'

export type TagProps = ComponentPropsWithRef<'span'> &
  ToneProps & {
    // The text (or children).
    label?: string
    // Image URL or node (e.g. an icon component).
    icon?: ReactNode
    // A remove button.
    removable?: boolean
    removeLabel?: string
    onRemove?: () => void
    round?: boolean
    small?: boolean
  }

export function Tag({
  label,
  icon,
  removable,
  removeLabel = 'Remove',
  onRemove,
  round,
  small,
  main,
  danger,
  warn,
  success,
  invert,
  soft,
  plain,
  className,
  children,
  ...props
}: TagProps) {
  return (
    <span
      className={cx(
        'tag',
        ...toneClasses({ main, danger, warn, success, invert, soft, plain }),
        round && 'round',
        small && 'small',
        className,
      )}
      {...props}
    >
      {icon && (
        <span className="tag_icon">
          <Media src={icon} />
        </span>
      )}
      <span className="tag_label">{children ?? label}</span>
      {removable && (
        <button
          className="tag_remove"
          type="button"
          aria-label={label ? `${removeLabel} ${label}` : removeLabel}
          onClick={onRemove}
        >
          <Icon name="close" />
        </button>
      )}
    </span>
  )
}
