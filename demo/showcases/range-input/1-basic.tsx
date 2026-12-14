import { useState } from 'react'
import { Field, RangeInput } from '@odium-ui/react'

export default function Basic() {
  const [price, setPrice] = useState<[number, number]>([200, 800])

  return (
    <Field label="Price" hint="€0 to €1,000, step 50">
      <RangeInput
        value={price}
        onChange={setPrice}
        name="price"
        max={1000}
        step={50}
        fromLabel="Minimum price"
        toLabel="Maximum price"
      />
    </Field>
  )
}
