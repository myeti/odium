// Seconds left before an action can be repeated (resending an email…):
// `start()` sets it to `seconds`, then it ticks down to 0.
import { useEffect, useState } from 'react'

export function useCountdown(seconds: number, running = false) {
  const [remaining, setRemaining] = useState(running ? seconds : 0)
  // Restarts the interval on each `start()`, even mid-count.
  const [generation, setGeneration] = useState(0)
  const ticking = remaining > 0

  useEffect(() => {
    if (!ticking) return
    const timer = setInterval(() => setRemaining((left) => (left <= 1 ? 0 : left - 1)), 1000)
    return () => clearInterval(timer)
  }, [ticking, generation])

  const start = () => {
    setRemaining(seconds)
    setGeneration((n) => n + 1)
  }
  const stop = () => setRemaining(0)

  return { remaining, start, stop }
}
