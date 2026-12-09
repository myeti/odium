export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

// Position of `value` between `min` and `max`, as a percentage.
export function percent(value: number, min: number, max: number): number {
  return max === min ? 0 : ((clamp(value, min, max) - min) / (max - min)) * 100
}
