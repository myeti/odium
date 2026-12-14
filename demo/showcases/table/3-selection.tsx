import { useState } from 'react'
import { Button } from '@odium-ui/react'
import { Table, type TableColumn } from '@odium-ui/react/table'

type Invoice = { id: number; customer: string; amount: number }

const invoices: Invoice[] = [
  { id: 1042, customer: 'Ada Lovelace', amount: 1280 },
  { id: 1043, customer: 'Alan Turing', amount: 312.5 },
  { id: 1044, customer: 'Grace Hopper', amount: 9420 },
  { id: 1045, customer: 'Edsger Dijkstra', amount: 74.99 },
]

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

const columns: TableColumn<Invoice>[] = [
  { key: 'id', label: 'Invoice', format: (v) => `#${v}` },
  { key: 'customer', label: 'Customer' },
  { key: 'amount', label: 'Amount', numeric: true, format: (v) => money.format(v) },
]

export default function Selection() {
  const [selected, setSelected] = useState<number[]>([1044])

  return (
    <>
      <Table
        selected={selected}
        onSelectedChange={setSelected}
        columns={columns}
        rows={invoices}
        caption="Invoices to pay"
        hideCaption
        selectable
      />
      <div className="stack row">
        <Button small main plain disabled={!selected.length}>
          Pay
        </Button>
      </div>
    </>
  )
}
