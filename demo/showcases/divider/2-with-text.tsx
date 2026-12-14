import { KeyRound, Mail } from 'lucide-react'
import { Button } from '@odium-ui/react'

export default function WithText() {
  return (
    <div className="stack">
      <Button main plain iconLeft={<Mail />}>
        Continue with email
      </Button>
      <p className="divider">or</p>
      <Button soft iconLeft={<KeyRound />}>
        Continue with single sign-on
      </Button>
    </div>
  )
}
