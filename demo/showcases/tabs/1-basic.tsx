import { useState } from 'react'
import { Tab, Tabs } from '@odium-ui/react'

export default function Basic() {
  const [active, setActive] = useState('overview')

  return (
    <Tabs value={active} onChange={setActive} label="Project">
      <Tab name="overview" title="Overview">
        <p>The project at a glance.</p>
      </Tab>
      <Tab name="activity" title="Activity">
        <p>What happened this week.</p>
      </Tab>
      <Tab name="members" title="Members">
        <p>Who works on it.</p>
      </Tab>
    </Tabs>
  )
}
