import { useId } from 'react'
import { Button, DescriptionItem, DescriptionList, Heading } from '@odium-ui/react'

export default function InABlock() {
  const billing = useId()

  return (
    <div className="stack large divided">
      <div className="stack small">
        <Heading level={4} title="Account" subtitle="Who owns this workspace" />
        <DescriptionList inline>
          <DescriptionItem label="Owner" value="Ada Lovelace" />
          <DescriptionItem label="Created" value="March 2024" />
        </DescriptionList>
      </div>
      <section className="stack small" aria-labelledby={billing}>
        <Heading
          level={4}
          titleId={billing}
          title="Billing"
          right={
            <Button small soft>
              Change plan
            </Button>
          }
        />
        <p className="text muted">Pro plan, renewed every month.</p>
      </section>
    </div>
  )
}
