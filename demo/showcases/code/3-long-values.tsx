export default function LongValues() {
  return (
    <p>
      The tint behind selected items is <code>--od-color-primary-soft</code>, derived from{' '}
      <code>oklch(from var(--od-color-primary) l c h / 0.16)</code>; breakpoints come from{' '}
      <code>@include od.up(tablet) {'{ … }'}</code>.
    </p>
  )
}
