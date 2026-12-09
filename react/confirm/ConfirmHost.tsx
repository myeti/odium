// Renders the dialogs queued by confirm() and alert(), one at a time. Mount it
// once, e.g. in the app's root component.
import { useEffect, useRef, useState } from 'react'
import { closeDialog, getDialogs, subscribe, type DialogEntry } from '../../utils/dialogs'
import { AlertDialog } from '../alert-dialog/AlertDialog'
import { Confirm } from './Confirm'

type Entry<K> = Extract<DialogEntry, { kind: K }>

export function ConfirmHost() {
  // The last entry of each kind stays rendered after it's answered, so the
  // dialog keeps its content while it animates out.
  const [confirmEntry, setConfirmEntry] = useState<Entry<'confirm'>>()
  const [alertEntry, setAlertEntry] = useState<Entry<'alert'>>()
  const [activeId, setActiveId] = useState<number | null>(null)
  const active = useRef<number | null>(null)

  useEffect(() => {
    let frame = 0
    const update = (queue: readonly DialogEntry[]) => {
      const head = queue[0]
      if (head?.id === active.current) return
      active.current = null
      setActiveId(null)
      cancelAnimationFrame(frame)
      if (!head) return
      // A frame later, so a dialog closing for the next one of the same kind
      // goes through close() (and restores the focus) before reopening.
      frame = requestAnimationFrame(() => {
        if (head.kind === 'confirm') setConfirmEntry(head)
        else setAlertEntry(head)
        active.current = head.id
        setActiveId(head.id)
      })
    }
    const off = subscribe(update)
    update(getDialogs())
    return () => {
      off()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      {confirmEntry && (
        <Confirm
          open={activeId === confirmEntry.id}
          title={confirmEntry.title}
          message={confirmEntry.message}
          confirmLabel={confirmEntry.confirmLabel}
          cancelLabel={confirmEntry.cancelLabel}
          danger={confirmEntry.danger}
          onConfirm={() => closeDialog(confirmEntry.id, true)}
          onCancel={() => closeDialog(confirmEntry.id, false)}
        />
      )}
      {alertEntry && (
        <AlertDialog
          open={activeId === alertEntry.id}
          title={alertEntry.title}
          message={alertEntry.message}
          okLabel={alertEntry.okLabel}
          main={alertEntry.tone === 'main' || alertEntry.tone === 'info'}
          danger={alertEntry.tone === 'danger'}
          warn={alertEntry.tone === 'warn'}
          success={alertEntry.tone === 'success'}
          onClose={() => closeDialog(alertEntry.id, true)}
        />
      )}
    </>
  )
}
