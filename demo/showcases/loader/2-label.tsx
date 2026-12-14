import { Loader } from '@odium-ui/react'

export default function Label() {
  return (
    <div className="stack row large">
      <Loader label="Fetching data…" />
      <Loader size="small" label="Refreshing" />
      <Loader loadingLabel="Loading the invoices…" />
    </div>
  )
}
