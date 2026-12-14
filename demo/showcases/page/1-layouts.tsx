import { ArrowRight } from 'lucide-react'
import { Button, DescriptionItem, DescriptionList } from '@odium-ui/react'

export default function Layouts() {
  return (
    <DescriptionList inline divided>
      <DescriptionItem label="default">
        <div className="stack small">
          <p className="text">Dashboards, settings: the page scrolls, its header stays on top.</p>
          <div className="stack row">
            <Button small soft to="/overview" iconRight={<ArrowRight />}>
              Overview
            </Button>
          </div>
        </div>
      </DescriptionItem>
      <DescriptionItem label="paper">
        <div className="stack small">
          <p className="text">
            Reading: a centered column (52rem), the footer lined up on it, an aside in the margin; the header stays full
            width.
          </p>
          <div className="stack row">
            <Button small soft to="/styleguide/foundations/principles" iconRight={<ArrowRight />}>
              Principles
            </Button>
          </div>
        </div>
      </DescriptionItem>
      <DescriptionItem label="screen">
        <div className="stack small">
          <p className="text">
            Apps: editors, canvases, inboxes, consoles. The page is exactly the viewport; panes fill it and scroll on
            their own. A scrolling page again on phones.
          </p>
          <div className="stack row">
            <Button small soft to="/customers" iconRight={<ArrowRight />}>
              Customers
            </Button>
          </div>
        </div>
      </DescriptionItem>
      <DescriptionItem label="auth">
        <div className="stack small">
          <p className="text">
            Before the app: a sign-in or a sign-up box, alone in the middle of the screen, without the menu.
          </p>
          <div className="stack row">
            <Button small soft to="/sign-in" iconRight={<ArrowRight />}>
              Sign in
            </Button>
          </div>
        </div>
      </DescriptionItem>
    </DescriptionList>
  )
}
