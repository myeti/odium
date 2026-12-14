import { CodeBlock } from '@odium-ui/react'

const scss = `@use '@odium-ui/sass' with (
  $brand: #0f9d6e,
  $default-theme: auto,
);`

export default function Header() {
  return <CodeBlock code={scss} title="styles/app.scss" language="scss" />
}
