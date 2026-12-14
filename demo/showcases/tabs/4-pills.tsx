import { useState } from 'react'
import { Tab, Tabs } from '@odium-ui/react'

export default function Pills() {
  const [period, setPeriod] = useState('week')

  return (
    <Tabs value={period} onChange={setPeriod} pills label="Period">
      <Tab name="day" title="Day">
        <p>Revenue for today.</p>
      </Tab>
      <Tab name="week" title="Week">
        <p>Revenue for this week.</p>
      </Tab>
      <Tab name="month" title="Month" tag="new">
        <p>Revenue for this month.</p>
      </Tab>
    </Tabs>
  )
}
