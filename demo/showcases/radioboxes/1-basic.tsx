import { useState } from 'react'
import { Field, Radioboxes } from '@odium-ui/react'

export default function Basic() {
  const [contact, setContact] = useState<string | null>(null)

  return (
    <Field label="Preferred contact" hint={`Value: ${contact}`}>
      <Radioboxes value={contact} onChange={setContact} name="contact" options={['Email', 'Phone', 'Mail']} />
    </Field>
  )
}
