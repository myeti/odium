import { Bell, Plus, Search } from 'lucide-react'
import { Button, PageHeader } from '@odium-ui/react'

export default function AppTools() {
  return (
    <PageHeader
      title="Customers"
      subtitle="2,841 active"
      right={
        <Button main plain iconLeft={<Plus />}>
          New customer
        </Button>
      }
      end={
        <>
          <Button soft aria-label="Search" iconLeft={<Search />} />
          <Button soft aria-label="Notifications" iconLeft={<Bell />} />
        </>
      }
    />
  )
}
