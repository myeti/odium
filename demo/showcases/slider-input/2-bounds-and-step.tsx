import { useState } from 'react'
import { Field, Grid, GridItem, SliderInput } from '@odium-ui/react'

export default function BoundsAndStep() {
  const [opacity, setOpacity] = useState(0.8)
  const [zoom, setZoom] = useState(100)

  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Opacity" hint="0 to 1, step 0.05">
          <SliderInput value={opacity} onChange={setOpacity} name="opacity" min={0} max={1} step={0.05} />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Zoom" hint="50 to 200, step 25">
          <SliderInput value={zoom} onChange={setZoom} name="zoom" min={50} max={200} step={25} />
        </Field>
      </GridItem>
    </Grid>
  )
}
