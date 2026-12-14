import { useState } from 'react'
import { Volume2 } from 'lucide-react'
import { Field, SliderInput } from '@odium-ui/react'

export default function Basic() {
  const [volume, setVolume] = useState(60)

  return (
    <Field label="Volume">
      <SliderInput value={volume} onChange={setVolume} name="volume" icon={<Volume2 />} />
    </Field>
  )
}
