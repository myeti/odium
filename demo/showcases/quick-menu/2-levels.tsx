import { QuickMenu } from '@odium-ui/react'

export default function Levels() {
  return (
    <QuickMenu
      title="Examples"
      items={[
        { id: 'explicit-items', label: 'Explicit items', level: 2 },
        { id: 'levels', label: 'Levels', level: 3 },
        { id: 'collected', label: 'Collected headings', level: 3 },
      ]}
    />
  )
}
