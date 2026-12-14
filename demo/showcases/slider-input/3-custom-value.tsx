import { useState } from 'react'
import { Field, SliderInput } from '@odium-ui/react'

export default function CustomValue() {
  const [brightness, setBrightness] = useState(40)

  return (
    <Field label="Brightness">
      <SliderInput
        value={brightness}
        onChange={setBrightness}
        name="brightness"
        showValue={false}
        right={<>{brightness} %</>}
      />
    </Field>
  )
}
