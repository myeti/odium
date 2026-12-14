import { Tab, Tabs } from '@odium-ui/react'

const sections = [
  'Overview',
  'Revenue',
  'Customers',
  'Subscriptions',
  'Invoices',
  'Refunds',
  'Payouts',
  'Disputes',
  'Reports',
  'Settings',
]

export default function Overflow() {
  return (
    <Tabs label="Billing">
      {sections.map((section) => (
        <Tab key={section} name={section} title={section}>
          <p>{section}</p>
        </Tab>
      ))}
    </Tabs>
  )
}
