import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Avatar, Badge, Button } from '@odium-ui/react'
import { Table, type TableColumn } from '@odium-ui/react/table'

type Invoice = { id: number; customer: string; email: string; status: 'paid' | 'pending' | 'failed'; amount: number }

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

const columns: TableColumn<Invoice>[] = [
  { key: 'id', label: 'Invoice', width: '6rem', format: (v) => `#${v}` },
  { key: 'customer', label: 'Customer' },
  { key: 'status', label: 'Status' },
  { key: 'amount', label: 'Amount', numeric: true, format: (v) => money.format(v) },
  { key: 'actions', label: 'Actions', align: 'end', width: '4rem' },
]

const statuses = {
  paid: { label: 'Paid', tone: { success: true } },
  pending: { label: 'Pending', tone: { warn: true } },
  failed: { label: 'Failed', tone: { danger: true } },
}

export default function CustomCells() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: 1042, customer: 'Ada Lovelace', email: 'ada@example.com', status: 'paid', amount: 1280 },
    { id: 1043, customer: 'Alan Turing', email: 'alan@example.com', status: 'pending', amount: 312.5 },
    { id: 1044, customer: 'Grace Hopper', email: 'grace@example.com', status: 'paid', amount: 9420 },
    { id: 1045, customer: 'Edsger Dijkstra', email: 'edsger@example.com', status: 'failed', amount: 74.99 },
  ])

  const remove = (id: number) => setInvoices((list) => list.filter((i) => i.id !== id))

  return (
    <Table
      columns={columns}
      rows={invoices}
      caption="Recent invoices"
      hideCaption
      renderCell={(key, row) => {
        switch (key) {
          case 'customer':
            return (
              <div className="stack row nowrap">
                <Avatar name={row.customer} size="small" decorative />
                <div>
                  <p className="text strong">{row.customer}</p>
                  <p className="text muted xsmall">{row.email}</p>
                </div>
              </div>
            )
          case 'status':
            return <Badge dot {...statuses[row.status].tone} label={statuses[row.status].label} />
          case 'actions':
            return (
              <Button
                small
                soft
                danger
                aria-label={`Delete invoice ${row.id}`}
                iconLeft={<Trash2 />}
                onClick={() => remove(row.id)}
              />
            )
        }
      }}
    />
  )
}
