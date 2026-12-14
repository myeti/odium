import { useState } from 'react'
import { CalendarDays, Clock } from 'lucide-react'
import { DateInput, Field, Grid, GridItem } from '@odium-ui/react'

export default function IconsAndStep() {
  const [start, setStart] = useState('')
  const [opening, setOpening] = useState('09:30')

  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Start date">
          <DateInput value={start} onChange={setStart} name="start" icon={<CalendarDays />} />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Opening time" hint="15-minute steps">
          <DateInput
            value={opening}
            onChange={setOpening}
            name="opening"
            type="time"
            step="900"
            left={<Clock size={16} />}
          />
        </Field>
      </GridItem>
    </Grid>
  )
}
