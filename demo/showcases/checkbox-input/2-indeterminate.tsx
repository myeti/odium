import { useState } from 'react'
import { CheckboxInput, Field } from '@odium-ui/react'

export default function Indeterminate() {
  const [reports, setReports] = useState([
    { label: 'Daily', checked: true },
    { label: 'Weekly', checked: false },
    { label: 'Monthly', checked: true },
  ])
  const all = reports.every((r) => r.checked)
  const some = reports.some((r) => r.checked) && !all

  const setAll = (checked: boolean) => setReports(reports.map((r) => ({ ...r, checked })))
  const setOne = (label: string, checked: boolean) =>
    setReports(reports.map((r) => (r.label === label ? { ...r, checked } : r)))

  return (
    <>
      <Field>
        <CheckboxInput value={all} onChange={setAll} label="All reports" indeterminate={some} />
      </Field>
      {/* One control per Field: these ones stand alone. */}
      <div className="stack small">
        {reports.map((report) => (
          <CheckboxInput
            key={report.label}
            value={report.checked}
            onChange={(checked) => setOne(report.label, checked)}
            label={report.label}
          />
        ))}
      </div>
    </>
  )
}
