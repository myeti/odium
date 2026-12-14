import { useMemo, useState } from 'react'
import { Pagination } from '@odium-ui/react'
import { Table, type TableColumn, type TableSort } from '@odium-ui/react/table'

type Server = { id: number; name: string; region: string; cpu: number; requests: number }

const regions = ['eu-west-1', 'us-east-1', 'ap-south-1', 'sa-east-1']
const servers: Server[] = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  name: `srv-${String(i + 1).padStart(2, '0')}`,
  region: regions[i % regions.length],
  cpu: (i * 37 + 11) % 100,
  requests: ((i * 7919) % 50000) + 120,
}))

const columns: TableColumn<Server>[] = [
  { key: 'name', label: 'Server', sortable: true },
  { key: 'region', label: 'Region', sortable: true },
  { key: 'cpu', label: 'CPU', numeric: true, sortable: true, format: (v) => `${v} %` },
  { key: 'requests', label: 'Requests / min', numeric: true, sortable: true, format: (v) => v.toLocaleString('en-US') },
]

const perPage = 8

export default function PaginatedTable() {
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState<TableSort | null>(null)

  const sorted = useMemo(() => {
    if (!sort) return servers
    const key = sort.key as keyof Server
    const factor = sort.direction === 'asc' ? 1 : -1
    return [...servers].sort((a, b) => (a[key] < b[key] ? -factor : a[key] > b[key] ? factor : 0))
  }, [sort])
  const rows = sorted.slice((page - 1) * perPage, page * perPage)

  // A new order starts from the first page.
  const onSortChange = (next: TableSort | null) => {
    setSort(next)
    setPage(1)
  }

  return (
    <>
      <Table
        sort={sort}
        onSortChange={onSortChange}
        columns={columns}
        rows={rows}
        caption="Servers"
        hideCaption
        manualSort
        compact
      />
      <div className="stack row end">
        <Pagination page={page} onPageChange={setPage} pages={Math.ceil(servers.length / perPage)} small />
      </div>
    </>
  )
}
