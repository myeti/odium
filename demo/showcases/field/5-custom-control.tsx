import { Field } from '@odium-ui/react'

export default function CustomControl() {
  return (
    <Field label="Invoice reference" hint="INV- and 4 digits">
      {({ id, describedby, invalid }) => (
        <div className={invalid ? 'input invalid' : 'input'}>
          <div className="input_main">
            <input
              id={id}
              className="input_control"
              name="reference"
              pattern="INV-\d{4}"
              placeholder="INV-0042"
              aria-describedby={describedby}
            />
          </div>
        </div>
      )}
    </Field>
  )
}
