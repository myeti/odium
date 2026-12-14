import { Button, toast } from '@odium-ui/react'

const wait = (ok: boolean) =>
  new Promise<string>((resolve, reject) =>
    setTimeout(() => (ok ? resolve('Q3 report') : reject(new Error('Network error'))), 2000),
  )

const exportPdf = () =>
  toast.promise(wait(true), {
    loading: { title: 'Exporting…', message: 'Preparing the PDF.' },
    success: (name) => ({ title: 'Exported', message: `${name} is ready.` }),
    error: (error) => ({ title: 'Export failed', message: (error as Error).message }),
  })

const sync = () =>
  toast.promise(wait(false), {
    loading: 'Syncing the data source…',
    success: 'Synced',
    error: (error) => ({ title: 'Sync failed', message: (error as Error).message }),
  })

export default function PromiseToast() {
  return (
    <div className="stack row">
      <Button main plain onClick={exportPdf}>
        Export (resolves)
      </Button>
      <Button danger soft onClick={sync}>
        Sync (rejects)
      </Button>
    </div>
  )
}
