import { useState } from 'react'
import { Button, Field, ToggleInput, Toaster, toast, type ToasterProps } from '@odium-ui/react'

type ToasterPlacement = NonNullable<ToasterProps['placement']>

const placements = (['top-end', 'bottom-end', 'top-center', 'bottom-center'] as const).map((value) => ({
  label: value,
  value,
}))

export default function Placement() {
  const [placement, setPlacement] = useState<ToasterPlacement>('top-end')

  return (
    <>
      <Field label="Placement">
        <ToggleInput value={placement} onChange={(value) => value && setPlacement(value)} options={placements} />
      </Field>
      <div className="stack row">
        <Button soft onClick={() => toast(`Shown at ${placement}.`)}>
          Show a toast
        </Button>
      </div>
      <Toaster placement={placement} />
    </>
  )
}
