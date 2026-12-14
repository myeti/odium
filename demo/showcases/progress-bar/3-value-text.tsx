import { ProgressBar } from '@odium-ui/react'

export default function ValueText() {
  return (
    <>
      <ProgressBar value={3} max={8} label="Files processed" showValue valueText="3 of 8" />
      <ProgressBar value={1.2} max={5} label="Bandwidth this month" showValue valueText="1.2 of 5 TB" />
    </>
  )
}
