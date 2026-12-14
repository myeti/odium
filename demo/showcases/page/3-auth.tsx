import { ArrowRight } from 'lucide-react'
import { Button, CodeBlock } from '@odium-ui/react'

const code = `<Page layout="auth" footer="© 2026 Acme · Privacy · Terms">
  <AuthBox title="Sign in">
    <form className="form" onSubmit={signIn}>…</form>
  </AuthBox>
</Page>`

export default function Auth() {
  return (
    <div className="stack">
      <CodeBlock code={code} language="tsx" />
      <div className="stack row">
        <Button small soft to="/sign-in" iconRight={<ArrowRight />}>
          Sign in
        </Button>
        <Button small soft to="/sign-up" iconRight={<ArrowRight />}>
          Sign up
        </Button>
        <Button small soft to="/magic-link" iconRight={<ArrowRight />}>
          Magic link
        </Button>
      </div>
    </div>
  )
}
