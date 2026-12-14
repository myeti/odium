import { useState } from 'react'
import { Users } from 'lucide-react'
import { Field, Grid, GridItem, NumberInput } from '@odium-ui/react'

export default function SteppersAndBounds() {
  const [seats, setSeats] = useState<number | null>(5)

  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Seats" hint={`1 to 50 · value: ${seats}`}>
          <NumberInput value={seats} onChange={setSeats} name="seats" icon={<Users />} min={1} max={50} />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Refresh interval" hint="Step 5">
          <NumberInput defaultValue={15} name="interval" min={5} max={60} step={5} right="min" />
        </Field>
      </GridItem>
    </Grid>
  )
}
