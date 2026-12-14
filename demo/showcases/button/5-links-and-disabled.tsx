import { ArrowRight } from 'lucide-react'
import { Button } from '@odium-ui/react'

export default function LinksAndDisabled() {
  return (
    <div className="stack row">
      <Button to="/styleguide/actions/toolbar" invert soft iconRight={<ArrowRight />}>
        Go to Toolbar
      </Button>
      <Button main plain disabled>
        Disabled
      </Button>
      <Button to="/styleguide/actions/toolbar" soft disabled>
        Disabled link
      </Button>
    </div>
  )
}
