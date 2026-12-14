import { Disclosure } from '@odium-ui/react'

export default function Basic() {
  return (
    <>
      <Disclosure title="Can I export my dashboards?">
        <p>Yes: every panel exports to CSV and PNG, and whole dashboards to PDF.</p>
      </Disclosure>
      <Disclosure title="Data retention" subtitle="Currently one year">
        <p>Older data is aggregated by day, then deleted.</p>
      </Disclosure>
    </>
  )
}
