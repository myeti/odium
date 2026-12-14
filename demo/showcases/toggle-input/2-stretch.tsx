import { useState } from 'react'
import { Field, ToggleInput } from '@odium-ui/react'

const views = [
  { label: 'List', value: 'list' },
  { label: 'Board', value: 'board' },
  { label: 'Timeline', value: 'timeline', disabled: true },
]

export default function Stretch() {
  const [view, setView] = useState<string | null>('list')

  return (
    <Field label="View" hint="Timeline: coming soon">
      <ToggleInput value={view} onChange={setView} name="view" options={views} stretch />
    </Field>
  )
}
