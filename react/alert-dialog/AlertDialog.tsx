// A small Modal with a single acknowledgement button (role="alertdialog").
// Every way of closing it (OK, Escape, close button, backdrop) calls `onClose`.
import { useId } from 'react'
import { cx } from '../../utils'
import { Button } from '../button/Button'
import { Icon } from '../_internal/Icon'
import { useControllable } from '../_internal/useControllable'
import { Modal, type ModalProps } from '../modal/Modal'

export type AlertDialogProps = Omit<
  ModalProps,
  'size' | 'placement' | 'subtitle' | 'footer' | 'header' | 'icon' | 'onClose'
> & {
  message?: string
  okLabel?: string
  // Tone (`main` by default).
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  onClose?: () => void
}

export function AlertDialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  message,
  okLabel = 'OK',
  main,
  danger,
  warn,
  success,
  onClose,
  className,
  children,
  ...props
}: AlertDialogProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const messageId = useId()
  const icon = danger ? 'danger' : warn ? 'warning' : success ? 'success' : 'info'

  const close = () => {
    onClose?.()
    setOpen(false)
  }

  return (
    <Modal
      className={cx(
        'alert-dialog',
        main && 'main',
        danger && 'danger',
        warn && 'warn',
        success && 'success',
        className,
      )}
      placement="center"
      role="alertdialog"
      aria-describedby={message ? messageId : undefined}
      {...props}
      open={open}
      // The Modal closed itself (Escape, close button, backdrop).
      onOpenChange={(value) => {
        if (!value && open) close()
      }}
      icon={
        <span className="alert-dialog_icon">
          <Icon name={icon} />
        </span>
      }
      footer={
        <Button
          plain
          main={!danger && !warn && !success}
          danger={danger}
          warn={warn}
          success={success}
          data-autofocus=""
          onClick={close}
        >
          {okLabel}
        </Button>
      }
    >
      {message && (
        <p id={messageId} className="alert-dialog_message">
          {message}
        </p>
      )}
      {children}
    </Modal>
  )
}
