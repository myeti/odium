import type { CSSProperties } from 'react'
import { Table } from '@odium-ui/react'

const regions = ['eu-west-1', 'us-east-1', 'ap-south-1', 'sa-east-1']
const servers = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `srv-${String(i + 1).padStart(2, '0')}`,
  region: regions[i % regions.length],
  cpu: (i * 37 + 11) % 100,
}))

export default function StickyHeader() {
  return (
    <Table
      columns={[
        { key: 'name', label: 'Server' },
        { key: 'region', label: 'Region' },
        { key: 'cpu', label: 'CPU', numeric: true, format: (v) => `${v} %` },
      ]}
      rows={servers}
      caption="Servers"
      hideCaption
      sticky
      compact
      style={{ '--od-table-max-height': '16rem' } as CSSProperties}
    />
  )
}
