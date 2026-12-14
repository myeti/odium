import { AuthBox, Button } from '@odium-ui/react'

export default function ExpiredLink() {
  return (
    <AuthBox
      level={4}
      title="This link has expired"
      subtitle="Sign-in links work once, for 15 minutes. Ask for a new one: it only takes a second."
    >
      <Button main plain to="/magic-link">
        Send me a new link
      </Button>
    </AuthBox>
  )
}
