import { useState } from 'react'
import { Field, TagsInput } from '@odium-ui/react'

export default function Separators() {
  const [recipients, setRecipients] = useState<string[]>([])

  return (
    <Field label="Recipients" hint="Space, comma or Enter to add">
      <TagsInput
        value={recipients}
        onChange={setRecipients}
        name="recipients"
        separators={['Enter', ' ', ',']}
        placeholder="ada@acme.dev"
      />
    </Field>
  )
}
