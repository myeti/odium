import { useState } from 'react'
import { ProgressBar } from '@odium-ui/react'

export default function Basic() {
  const [upload] = useState(35)

  return <ProgressBar value={upload} label="Uploading report.pdf" showValue success={upload === 100} />
}
