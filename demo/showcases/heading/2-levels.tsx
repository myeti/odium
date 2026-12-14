import { Heading } from '@odium-ui/react'

export default function Levels() {
  return (
    <div>
      <Heading level={2} title="Level 2" subtitle="A part of the page" />
      <Heading level={3} title="Level 3" subtitle="A section of that part" />
      <Heading level={4} title="Level 4" subtitle="A group inside a block: no room of its own" />
      <Heading level={5} title="Level 5" />
      <Heading level={6} title="Level 6" />
    </div>
  )
}
