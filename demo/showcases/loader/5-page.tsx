import { useEffect, useRef, useState } from 'react'
import { Button, Loader } from '@odium-ui/react'

export default function Page() {
  const [loading, setLoading] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const show = () => {
    setLoading(true)
    timer.current = setTimeout(() => setLoading(false), 2000)
  }

  return (
    <>
      <div className="stack row">
        <Button soft onClick={show}>
          Show for 2 seconds
        </Button>
      </div>
      {loading && <Loader page size="large" label="Preparing your workspace…" />}
    </>
  )
}
