// Shared by ProgressBar and ProgressCircle.
import { percent } from './math'

// Share of `value` in [0, max], as a percentage; null when indeterminate
// (no value).
export function progress(value: number | null | undefined, max = 100): number | null {
  return value == null || Number.isNaN(value) ? null : percent(value, 0, max)
}

const percentFormat = new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 0 })

// "45%", in the user's locale.
export function formatPercent(share: number): string {
  return percentFormat.format(share / 100)
}
