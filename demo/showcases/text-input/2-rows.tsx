import { useState } from 'react'
import { Field, Grid, GridItem, TextInput } from '@odium-ui/react'

export default function Rows() {
  const [message, setMessage] = useState('')
  const [notes, setNotes] = useState('Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6\nLine 7')

  return (
    <Grid cols={2}>
      <GridItem>
        <Field label="Message" hint="1 row, grows">
          <TextInput value={message} onChange={setMessage} name="message" rows={1} placeholder="Type a message" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Notes" hint="1 row minimum, scrolls beyond 5">
          <TextInput value={notes} onChange={setNotes} name="notes" rows={1} maxRows={5} />
        </Field>
      </GridItem>
    </Grid>
  )
}
