import { Disclosure, DisclosureGroup } from '@odium-ui/react'

const faq = [
  { q: 'Can I export my dashboards?', a: 'Yes: every panel exports to CSV and PNG, and whole dashboards to PDF.' },
  { q: 'How long is data kept?', a: 'Seven days on the Free plan, a year on Pro, as long as you need on Enterprise.' },
  {
    q: 'Is single sign-on supported?',
    a: 'SAML and OIDC are available on the Enterprise plan, with SCIM provisioning.',
  },
]

export default function Exclusive() {
  return (
    <>
      <DisclosureGroup exclusive>
        {faq.map((item, i) => (
          <Disclosure key={item.q} title={item.q} defaultOpen={i === 0}>
            <p>{item.a}</p>
          </Disclosure>
        ))}
      </DisclosureGroup>
      <Disclosure name="billing" title="Invoices">
        <p>Sent on the first of every month.</p>
      </Disclosure>
      <Disclosure name="billing" title="Payment method">
        <p>A card or a bank transfer.</p>
      </Disclosure>
    </>
  )
}
