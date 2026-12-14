import { QuickMenu } from '@odium-ui/react'

// The ids of this page's example panels.
const items = [
  { id: 'explicit-items', label: 'Explicit items' },
  { id: 'levels', label: 'Levels' },
  { id: 'collected', label: 'Collected headings' },
]

export default function ExplicitItems() {
  return <QuickMenu items={items} title="Examples" />
}
