import { useState } from 'react'
import { Field, Radioboxes } from '@odium-ui/react'

export default function Inline() {
  const [size, setSize] = useState<string | null>('M')

  return (
    <Field label="T-shirt size">
      <Radioboxes value={size} onChange={setSize} name="size" options={['XS', 'S', 'M', 'L', 'XL']} inline />
    </Field>
  )
}
