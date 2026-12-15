import { AuthBox, Brand } from '@odium-ui/react'

export default function Basic() {
  return (
    <AuthBox
      level={4}
      title="Welcome"
      subtitle="Sign in to continue to mission control."
      brand={<Brand title="Odium UI" subtitle="Dashboard UI library" logo="./favicon.svg" />}
    />
  )
}
