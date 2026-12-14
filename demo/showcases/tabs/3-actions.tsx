import { Plus } from 'lucide-react'
import { Button, Tab, Tabs } from '@odium-ui/react'

export default function Actions() {
  return (
    <Tabs
      label="Team"
      right={
        <Button small main plain iconLeft={<Plus />}>
          Invite
        </Button>
      }
    >
      <Tab name="members" title="Members" tag="8">
        <p>Eight people in the team.</p>
      </Tab>
      <Tab name="invitations" title="Invitations" tag="2">
        <p>Two invitations waiting.</p>
      </Tab>
    </Tabs>
  )
}
