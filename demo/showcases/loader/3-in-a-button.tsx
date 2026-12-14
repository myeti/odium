import { useEffect, useRef, useState } from 'react'
import { Save } from 'lucide-react'
import { Button, Loader } from '@odium-ui/react'

export default function InAButton() {
  const [saving, setSaving] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const save = () => {
    if (saving) return
    setSaving(true)
    timer.current = setTimeout(() => setSaving(false), 2000)
  }

  return (
    <div className="stack row">
      <Button main plain iconLeft={saving ? undefined : <Save />} onClick={save}>
        {saving ? <Loader size="small" label="Saving…" /> : 'Save'}
      </Button>
    </div>
  )
}
