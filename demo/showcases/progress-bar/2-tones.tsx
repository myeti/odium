import { ProgressBar } from '@odium-ui/react'

export default function Tones() {
  return (
    <>
      <ProgressBar value={62} label="Storage" showValue />
      <ProgressBar value={100} label="Import" showValue success />
      <ProgressBar value={87} label="Monthly quota" showValue warn />
      <ProgressBar value={98} label="Disk space" showValue danger />
    </>
  )
}
