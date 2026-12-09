// When a box changes step (`sent`), the focus follows to the new step's
// first element, so it's announced — not on the first render.
import { useEffect, useRef, type RefObject } from 'react'
import { useLatest } from './useLatest'

export function useStepFocus(step: boolean, root: RefObject<HTMLElement | null>, target: (step: boolean) => string) {
  const previous = useRef(step)
  const latestTarget = useLatest(target)

  useEffect(() => {
    if (previous.current === step) return
    previous.current = step
    root.current?.querySelector<HTMLElement>(latestTarget.current(step))?.focus()
  }, [step, root, latestTarget])
}
