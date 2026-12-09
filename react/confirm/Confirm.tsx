// A small Modal asking a yes / no question. Every way of closing it other than
// the Confirm button (Cancel, Escape, close button, backdrop) is a cancel.
import { useId } from 'react'
import { cx } from '../../utils'
import { Button } from '../button/Button'
import { useControllable } from '../_internal/useControllable'
import { Modal, type ModalProps } from '../modal/Modal'

export type ConfirmProps = Omit<
  ModalProps,
  | 'size'
  | 'placement'
  | 'dismissible'
  | 'persistent'
  | 'closeLabel'
  | 'subtitle'
  | 'footer'
  | 'header'
  | 'icon'
  | 'onCancel'
> & {
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  // A destructive action: red Confirm button, initial focus on Cancel.
  danger?: boolean
  onConfirm?: () => void
  onCancel?: () => void
}

export function Confirm({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger,
  onConfirm,
  onCancel,
  className,
  children,
  ...props
}: ConfirmProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const messageId = useId()

  const answer = (confirmed: boolean) => {
    if (confirmed) onConfirm?.()
    else onCancel?.()
    setOpen(false)
  }

  return (
    <Modal
      className={cx('confirm', className)}
      placement="center"
      dismissible={false}
      role="alertdialog"
      aria-describedby={message ? messageId : undefined}
      {...props}
      open={open}
      // The Modal closed itself (Escape, close button, backdrop).
      onOpenChange={(value) => {
        if (!value && open) answer(false)
      }}
      footer={
        <>
          <Button soft data-autofocus={danger ? '' : undefined} onClick={() => answer(false)}>
            {cancelLabel}
          </Button>
          <Button
            plain
            main={!danger}
            danger={danger}
            data-autofocus={danger ? undefined : ''}
            onClick={() => answer(true)}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {message && (
        <p id={messageId} className="confirm_message">
          {message}
        </p>
      )}
      {children}
    </Modal>
  )
}
