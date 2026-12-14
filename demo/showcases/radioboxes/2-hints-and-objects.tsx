import { useState } from 'react'
import { Field, Radioboxes } from '@odium-ui/react'

type Plan = { id: string; seats: number }

const plans: { label: string; value: Plan; hint: string; disabled?: boolean }[] = [
  { label: 'Starter', value: { id: 'starter', seats: 3 }, hint: 'Up to 3 seats — free' },
  { label: 'Team', value: { id: 'team', seats: 20 }, hint: 'Up to 20 seats — €12 / seat' },
  { label: 'Enterprise', value: { id: 'enterprise', seats: 0 }, hint: 'Contact sales', disabled: true },
]

export default function HintsAndObjects() {
  const [plan, setPlan] = useState<Plan | null>(plans[0].value)

  return (
    <Field label="Plan" hint={`Value: ${JSON.stringify(plan)}`}>
      <Radioboxes value={plan} onChange={setPlan} name="plan" options={plans} />
    </Field>
  )
}
