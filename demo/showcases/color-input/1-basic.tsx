import { useState } from 'react'
import { ColorInput, Field } from '@odium-ui/react'

export default function Basic() {
  const [brand, setBrand] = useState('#98a6ff')

  return (
    <Field label="Brand color" hint={brand || 'empty'}>
      <ColorInput value={brand} onChange={setBrand} name="brand" />
    </Field>
  )
}
