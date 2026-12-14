import type { CSSProperties } from 'react'
import { Heading } from '@odium-ui/react'

export default function Tones() {
  return (
    <div className="stack" style={{ '--od-heading-space-before': 0, '--od-heading-space-after': 0 } as CSSProperties}>
      <Heading main title="Main" subtitle="A colored title" />
      <Heading danger title="Danger" />
      <Heading main soft title="Main, soft" subtitle="A tinted band" />
      <Heading success soft title="Success, soft" />
      <Heading warn plain title="Warn, plain" subtitle="A solid band" />
      <Heading invert plain title="Invert, plain" />
    </div>
  )
}
