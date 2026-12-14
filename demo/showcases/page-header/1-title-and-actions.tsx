import { Download, Share2 } from 'lucide-react'
import { Button, PageHeader } from '@odium-ui/react'

export default function TitleAndActions() {
  return (
    <PageHeader
      title="Analytics"
      subtitle="Last 30 days, all regions"
      right={
        <>
          <Button soft iconLeft={<Share2 />}>
            Share
          </Button>
          <Button main plain iconLeft={<Download />}>
            Export
          </Button>
        </>
      }
    />
  )
}
