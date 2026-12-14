import { useState } from 'react'
import { SwitchInput, Table } from '@odium-ui/react'

const servers = [
  { id: 1, name: 'srv-01', region: 'eu-west-1', cpu: '11 %', requests: '8,039' },
  { id: 2, name: 'srv-02', region: 'us-east-1', cpu: '48 %', requests: '15,958' },
  { id: 3, name: 'srv-03', region: 'ap-south-1', cpu: '85 %', requests: '23,877' },
  { id: 4, name: 'srv-04', region: 'sa-east-1', cpu: '22 %', requests: '31,796' },
  { id: 5, name: 'srv-05', region: 'eu-west-1', cpu: '59 %', requests: '39,715' },
]

export default function StripedAndCompact() {
  const [striped, setStriped] = useState(true)
  const [compact, setCompact] = useState(true)

  return (
    <>
      <div className="stack row">
        <SwitchInput value={striped} onChange={setStriped} label="Striped" />
        <SwitchInput value={compact} onChange={setCompact} label="Compact" />
      </div>
      <Table
        columns={[
          { key: 'name', label: 'Server' },
          { key: 'region', label: 'Region' },
          { key: 'cpu', label: 'CPU', numeric: true },
          { key: 'requests', label: 'Requests / min', numeric: true },
        ]}
        rows={servers}
        caption="Servers"
        hideCaption
        striped={striped}
        compact={compact}
      />
    </>
  )
}
