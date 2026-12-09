// Seconds left before an action can be repeated (resending an email…):
// `start()` sets it to `seconds`, then it ticks down to 0.
import { onUnmounted, ref } from 'vue'

export function useCountdown(seconds: () => number) {
  const remaining = ref(0)
  let timer: ReturnType<typeof setInterval> | undefined

  const stop = () => {
    clearInterval(timer)
    timer = undefined
  }

  const start = () => {
    stop()
    remaining.value = seconds()
    if (remaining.value <= 0 || typeof window === 'undefined') return
    timer = setInterval(() => {
      remaining.value -= 1
      if (remaining.value <= 0) stop()
    }, 1000)
  }

  onUnmounted(stop)
  return { remaining, start, stop }
}
