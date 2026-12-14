import { useState } from 'react'
import { SwitchInput } from '@odium-ui/react'

export default function Divided() {
  const [email, setEmail] = useState(true)
  const [digest, setDigest] = useState(false)

  return (
    <div className="stack divided">
      <div className="stack small">
        <p className="text strong">Notifications</p>
        <p className="text muted small">How you hear about activity on your reports.</p>
      </div>
      <SwitchInput value={email} onChange={setEmail} label="Email me on every comment" />
      <SwitchInput value={digest} onChange={setDigest} label="Weekly digest" />
    </div>
  )
}
