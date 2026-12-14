import { Announcement } from '@odium-ui/react'

export default function Tones() {
  return (
    <div className="stack small">
      <Announcement title="Scheduled maintenance">
        The dashboard will be read-only on Sunday from 02:00 to 04:00 UTC.
      </Announcement>
      <Announcement success title="Export ready">
        Your Q3 report has been generated.
      </Announcement>
      <Announcement warn title="Quota almost reached">
        You have used 92% of your monthly API calls.
      </Announcement>
      <Announcement danger title="Payment failed">
        We couldn’t charge your card. Update your billing details to keep your plan.
      </Announcement>
      <Announcement invert>A message without a title, in the theme’s text color.</Announcement>
    </div>
  )
}
