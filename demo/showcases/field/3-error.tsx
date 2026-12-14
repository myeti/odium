import { useState } from 'react'
import { Field, StringInput } from '@odium-ui/react'

const taken = ['ada', 'grace', 'alan']

export default function ExternalError() {
  const [username, setUsername] = useState('ada')
  const error = taken.includes(username.trim().toLowerCase()) ? 'This username is taken' : undefined

  return (
    <Field label="Username" hint="Try another name" error={error}>
      <StringInput value={username} onChange={setUsername} name="username" />
    </Field>
  )
}
