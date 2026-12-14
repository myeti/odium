import { useState } from 'react'
import { ColorInput, Field } from '@odium-ui/react'

const palette = [
  { value: '#98a6ff', label: 'Periwinkle' },
  { value: '#3ccf8e', label: 'Green' },
  { value: '#f5b544', label: 'Amber' },
  { value: '#ff8585', label: 'Coral' },
  { value: '#5ccfe6', label: 'Cyan' },
  { value: '#c99bf0', label: 'Lilac' },
]

export default function Swatches() {
  const [accent, setAccent] = useState('#3ccf8e')

  return (
    <Field label="Accent" hint={accent}>
      <ColorInput value={accent} onChange={setAccent} name="accent" swatches={palette} />
    </Field>
  )
}
