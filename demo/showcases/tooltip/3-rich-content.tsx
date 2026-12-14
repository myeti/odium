import type { CSSProperties } from 'react'
import { Info } from 'lucide-react'
import { Button, Tooltip } from '@odium-ui/react'

export default function RichContent() {
  return (
    <div className="stack row">
      <Tooltip
        placement="end"
        content={
          <>
            <div className="tooltip_title">Revenue, Q3</div>
            <div className="tooltip_item">
              <span
                className="tooltip_swatch"
                style={{ '--od-tooltip-swatch': 'var(--od-color-chart-1)' } as CSSProperties}
              />
              <span className="tooltip_label">2026</span>
              <span className="tooltip_value">€12,400</span>
            </div>
            <div className="tooltip_item">
              <span
                className="tooltip_swatch"
                style={{ '--od-tooltip-swatch': 'var(--od-color-chart-2)' } as CSSProperties}
              />
              <span className="tooltip_label">2025</span>
              <span className="tooltip_value">€9,800</span>
            </div>
          </>
        }
      >
        <Button soft iconLeft={<Info />}>
          Revenue
        </Button>
      </Tooltip>
    </div>
  )
}
