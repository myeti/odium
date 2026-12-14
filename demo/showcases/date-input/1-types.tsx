import { useState } from 'react'
import { DateInput, Field, Grid, GridItem } from '@odium-ui/react'

export default function Types() {
  const [date, setDate] = useState('2026-12-08')
  const [time, setTime] = useState('14:30')
  const [meeting, setMeeting] = useState('')
  const [month, setMonth] = useState('')
  const [week, setWeek] = useState('')

  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Due date" hint={`date · ${date || 'empty'}`}>
          <DateInput value={date} onChange={setDate} name="due" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Reminder" hint={`time · ${time || 'empty'}`}>
          <DateInput value={time} onChange={setTime} name="reminder" type="time" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Meeting" hint={`datetime-local · ${meeting || 'empty'}`}>
          <DateInput value={meeting} onChange={setMeeting} name="meeting" type="datetime-local" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Billing month" hint={`month · ${month || 'empty'}`}>
          <DateInput value={month} onChange={setMonth} name="billing" type="month" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Sprint" hint={`week · ${week || 'empty'}`}>
          <DateInput value={week} onChange={setWeek} name="sprint" type="week" />
        </Field>
      </GridItem>
    </Grid>
  )
}
