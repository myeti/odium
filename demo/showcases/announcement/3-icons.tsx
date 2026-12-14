import { Megaphone } from 'lucide-react'
import { Announcement } from '@odium-ui/react'

export default function Icons() {
  return (
    <div className="stack small">
      <Announcement soft warn icon={<Megaphone />} title="Custom icon">
        Any component, or an image URL.
      </Announcement>
      <Announcement soft icon={false} title="No icon">
        For a quieter message.
      </Announcement>
    </div>
  )
}
