import { useState } from 'react'
import { Checkboxes, Field } from '@odium-ui/react'

const options = [
  { label: 'Email', value: 'email', hint: 'Daily digest' },
  { label: 'SMS', value: 'sms', hint: 'Critical alerts only' },
  { label: 'Push', value: 'push' },
  { label: 'Slack', value: 'slack', hint: 'Requires the Slack integration', disabled: true },
]

export default function Basic() {
  const [channels, setChannels] = useState<string[]>(['email'])

  return (
    <Field label="Notify me by" hint={channels.join(', ') || 'None'}>
      <Checkboxes value={channels} onChange={setChannels} name="channels" options={options} />
    </Field>
  )
}
