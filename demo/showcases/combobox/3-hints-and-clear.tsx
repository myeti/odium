import { useState } from 'react'
import { Combobox, Field, Grid, GridItem } from '@odium-ui/react'

const timezones = [
  { label: 'Paris', value: 'Europe/Paris', hint: 'UTC+1' },
  { label: 'London', value: 'Europe/London', hint: 'UTC' },
  { label: 'New York', value: 'America/New_York', hint: 'UTC−5' },
  { label: 'Tokyo', value: 'Asia/Tokyo', hint: 'UTC+9' },
]
const plans = [
  { label: 'Free', value: 'free' },
  { label: 'Pro', value: 'pro' },
  { label: 'Enterprise', value: 'enterprise', hint: 'Contact sales', disabled: true },
]

export default function HintsAndClear() {
  const [timezone, setTimezone] = useState<string | null>('Europe/Paris')
  const [plan, setPlan] = useState<string | null>(null)

  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Timezone" hint="Clearable">
          <Combobox
            value={timezone}
            onChange={setTimezone}
            name="timezone"
            options={timezones}
            clearable
            placeholder="Choose a timezone"
          />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Plan" hint="A disabled option">
          <Combobox
            value={plan}
            onChange={setPlan}
            name="plan"
            options={plans}
            placeholder="Choose a plan"
            emptyLabel="No such plan"
          />
        </Field>
      </GridItem>
    </Grid>
  )
}
