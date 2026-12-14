import { CodeBlock } from '@odium-ui/react'

const scss = `@use '@odium-ui/sass' with (
  $themes: (dark, light),
  $default-theme: auto,
);

@use '@odium-ui/sass/tools' as od;

.my-widget {
  display: grid;
  gap: var(--od-space-m);

  @include od.up(tablet) {
    grid-template-columns: 1fr 1fr;
  }
}`

export default function LineNumbers() {
  return <CodeBlock code={scss} title="styles/app.scss" language="scss" lineNumbers />
}
