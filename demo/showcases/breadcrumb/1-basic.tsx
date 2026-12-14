import { House } from 'lucide-react'
import { Breadcrumb } from '@odium-ui/react'

export default function Basic() {
  return (
    <Breadcrumb
      items={[
        { label: 'Home', to: '/', icon: <House /> },
        { label: 'Navigation', to: '/styleguide/navigation' },
        { label: 'Breadcrumb' },
      ]}
    />
  )
}
