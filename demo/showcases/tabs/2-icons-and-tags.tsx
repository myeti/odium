import { Activity, Bell, LayoutDashboard, Users } from 'lucide-react'
import { Tab, Tabs } from '@odium-ui/react'

export default function IconsAndTags() {
  return (
    <Tabs label="Project">
      <Tab name="overview" title="Overview" icon={<LayoutDashboard />}>
        <p>The project at a glance.</p>
      </Tab>
      <Tab name="activity" title="Activity" icon={<Activity />} tag="12">
        <p>Twelve events this week.</p>
      </Tab>
      <Tab name="members" title="Members" icon={<Users />}>
        <p>Who works on it.</p>
      </Tab>
      <Tab name="alerts" title="Alerts" icon={<Bell />} disabled>
        <p>No alerts on this plan.</p>
      </Tab>
    </Tabs>
  )
}
