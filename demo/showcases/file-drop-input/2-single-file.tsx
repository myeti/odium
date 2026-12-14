import { useState } from 'react'
import { Field, FileDropInput } from '@odium-ui/react'

export default function SingleFile() {
  const [avatar, setAvatar] = useState<File[]>([])

  return (
    <Field label="Avatar" hint="One PNG or JPEG">
      <FileDropInput
        value={avatar}
        onChange={setAvatar}
        name="avatar"
        accept="image/png,image/jpeg"
        dropLabel="Drop your picture here or"
        browseLabel="choose one"
      />
    </Field>
  )
}
