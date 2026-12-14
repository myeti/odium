import { useState } from 'react'
import { Paperclip } from 'lucide-react'
import { Field, FileInput } from '@odium-ui/react'

export default function Multiple() {
  const [photos, setPhotos] = useState<File[]>([])

  return (
    <Field label="Photos" hint={`${photos.length} selected`}>
      <FileInput
        value={photos}
        onChange={setPhotos}
        name="photos"
        accept="image/*"
        multiple
        icon={<Paperclip />}
        placeholder="No photo yet"
        buttonLabel="Add photos"
      />
    </Field>
  )
}
