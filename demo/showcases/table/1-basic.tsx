import { Table } from '@odium-ui/react'

const resources = [
  { id: 'cpu', metric: 'CPU', value: '42 %', limit: '80 %' },
  { id: 'mem', metric: 'Memory', value: '6.1 GB', limit: '8 GB' },
  { id: 'disk', metric: 'Disk', value: '118 GB', limit: '256 GB' },
]

export default function Basic() {
  return (
    <Table
      columns={[
        { key: 'metric', label: 'Metric' },
        { key: 'value', label: 'Usage', numeric: true },
        { key: 'limit', label: 'Limit', numeric: true },
      ]}
      rows={resources}
      caption="Server resources"
    />
  )
}
