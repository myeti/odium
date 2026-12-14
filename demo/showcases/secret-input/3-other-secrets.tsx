import { useState } from 'react'
import { KeyRound } from 'lucide-react'
import { Field, SecretInput } from '@odium-ui/react'

export default function OtherSecrets() {
  const [apiKey, setApiKey] = useState('sk_test_3f9a8c1d2e7b')

  return (
    <Field label="API key">
      <SecretInput
        value={apiKey}
        onChange={setApiKey}
        name="api-key"
        autoComplete="off"
        revealLabel="Show key"
        left={<KeyRound size={16} />}
      />
    </Field>
  )
}
