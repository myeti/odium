import { House } from 'lucide-react'
import { Breadcrumb } from '@odium-ui/react'

export default function LongLabels() {
  return (
    <Breadcrumb
      items={[
        { label: 'Home', to: '/', icon: <House /> },
        { label: 'Website redesign and the new documentation portal', to: '/styleguide/navigation' },
        { label: 'Launch checklist for the public website and the documentation' },
      ]}
    />
  )
}
