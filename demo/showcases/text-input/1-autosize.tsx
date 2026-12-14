import { useState } from 'react'
import { MessageSquare } from 'lucide-react'
import { Field, TextInput } from '@odium-ui/react'

export default function Autosize() {
  const [comment, setComment] = useState('')

  return (
    <Field label="Comment">
      <TextInput
        value={comment}
        onChange={setComment}
        name="comment"
        icon={<MessageSquare />}
        placeholder="Write a comment…"
      />
    </Field>
  )
}
