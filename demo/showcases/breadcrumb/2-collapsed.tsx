import { House } from 'lucide-react'
import { Breadcrumb } from '@odium-ui/react'

const items = [
  { label: 'Home', to: '/', icon: <House /> },
  { label: 'Workspaces', to: '/styleguide/navigation' },
  { label: 'Acme Corporation', to: '/styleguide/navigation' },
  { label: 'Projects', to: '/styleguide/navigation' },
  { label: 'Website redesign', to: '/styleguide/navigation' },
  { label: 'Launch checklist' },
]

export default function Collapsed() {
  return (
    <>
      <Breadcrumb items={items} />
      <Breadcrumb items={items} max={3} />
    </>
  )
}
