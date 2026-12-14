import { ProgressBar } from '@odium-ui/react'

export default function Indeterminate() {
  return (
    <>
      <ProgressBar label="Preparing the export…" />
      <ProgressBar small aria-label="Loading" />
    </>
  )
}
