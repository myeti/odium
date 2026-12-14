import { useState } from 'react'
import { SwitchInput, Table } from '@odium-ui/react'

const invoices = [
  { id: 1042, customer: 'Ada Lovelace', amount: '$1,280.00' },
  { id: 1043, customer: 'Alan Turing', amount: '$312.50' },
  { id: 1044, customer: 'Grace Hopper', amount: '$9,420.00' },
]

export default function Loading() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <div className="stack row">
        <SwitchInput value={loading} onChange={setLoading} label="Loading" />
      </div>
      <Table
        columns={[
          { key: 'id', label: 'Invoice', format: (v) => `#${v}` },
          { key: 'customer', label: 'Customer' },
          { key: 'amount', label: 'Amount', numeric: true },
        ]}
        rows={invoices}
        caption="Invoices"
        hideCaption
        loading={loading}
        loadingLabel="Loading the invoices…"
      />
    </>
  )
}
