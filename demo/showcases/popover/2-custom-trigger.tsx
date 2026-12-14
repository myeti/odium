import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { Button, Checkboxes, Field, Popover, ToggleInput } from '@odium-ui/react'

export default function CustomTrigger() {
  const [open, setOpen] = useState(false)
  const [plans, setPlans] = useState(['Team'])
  const [period, setPeriod] = useState<string | null>('30d')

  return (
    <>
      <div className="stack row">
        <Popover
          open={open}
          onOpenChange={setOpen}
          title="Filters"
          subtitle="Applied to the table"
          trigger={(props) => (
            <Button {...props} aria-expanded={open} soft iconLeft={<SlidersHorizontal />}>
              Filters
            </Button>
          )}
          footer={
            <div className="stack row end">
              <Button small soft onClick={() => setPlans([])}>
                Reset
              </Button>
              <Button small main plain onClick={() => setOpen(false)}>
                Apply
              </Button>
            </div>
          }
        >
          <div className="stack">
            <Field label="Plans">
              <Checkboxes value={plans} onChange={setPlans} options={['Starter', 'Team', 'Enterprise']} />
            </Field>
            <Field label="Period">
              <ToggleInput
                value={period}
                onChange={setPeriod}
                options={[
                  { label: '7 days', value: '7d' },
                  { label: '30 days', value: '30d' },
                ]}
              />
            </Field>
          </div>
        </Popover>
      </div>
      <p className="text muted">
        Plans: {plans.join(', ') || 'none'} · period: {period}
      </p>
    </>
  )
}
