import { Button, ChatMessage } from '@odium-ui/react'

export default function RichContent() {
  return (
    <div className="stack small">
      <ChatMessage author="Assistant" time="11:31">
        <p>Two incidents last week:</p>
        <ul>
          <li>
            Monday: the <code>eu-west-1</code> gateway timed out for 12 minutes.
          </li>
          <li>Thursday: a failed payment retry loop, now fixed.</li>
        </ul>
        <p>Want the full report?</p>
        <div className="stack row small">
          <Button small soft main>
            Yes, send it
          </Button>
          <Button small soft>
            Not now
          </Button>
        </div>
      </ChatMessage>
    </div>
  )
}
