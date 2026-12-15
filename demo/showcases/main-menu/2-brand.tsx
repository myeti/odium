import { Brand } from '@odium-ui/react'

export default function BrandExample() {
  return (
    <div className="stack row large">
      <Brand title="Acme" subtitle="Admin" logo="./favicon.svg" />
      <Brand title="Acme" logo="./favicon.svg" />
    </div>
  )
}
