import { ProgressBar } from '@odium-ui/react'

export default function Small() {
  return (
    <>
      <ProgressBar value={40} small label="Profile completion" showValue />
      <ProgressBar value={70} small aria-label="Onboarding progress" />
    </>
  )
}
