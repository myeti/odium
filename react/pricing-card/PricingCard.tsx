import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
import { cx } from '../../utils'
import { Button } from '../button/Button'
import { Icon } from '../_internal/Icon'

export type PricingCardProps = Omit<ComponentPropsWithRef<'article'>, 'onSelect' | 'children'> & {
  name: string
  price: ReactNode
  // E.g. "/ month".
  period?: string
  description?: string
  // A plain string is an included feature.
  features?: (string | { label: string; included?: boolean })[]
  // Call to action (a Button): its text, and its route if any.
  cta?: string
  to?: string
  // Router link component, receives `to` (e.g. react-router's Link).
  linkAs?: ElementType
  onSelect?: () => void
  // Replaces the call to action.
  footer?: ReactNode
  // Highlighted plan, with an optional badge ("Most popular").
  featured?: boolean
  badge?: string
  // Hidden prefix of the excluded features, for assistive technology.
  excludedLabel?: string
}

export function PricingCard({
  name,
  price,
  period,
  description,
  features = [],
  cta,
  to,
  linkAs,
  onSelect,
  footer,
  featured,
  badge,
  excludedLabel = 'Not included:',
  className,
  ...props
}: PricingCardProps) {
  const items = features.map((f) => (typeof f === 'string' ? { label: f, included: true } : { included: true, ...f }))

  return (
    <article className={cx('pricing-card', featured && 'featured', className)} {...props}>
      <div className="pricing-card_header">
        <h3 className="pricing-card_name">{name}</h3>
        {badge && <span className="pricing-card_badge">{badge}</span>}
      </div>
      {description && <p className="pricing-card_description">{description}</p>}
      <p className="pricing-card_price">
        <span className="pricing-card_amount">{price}</span>
        {period && <span className="pricing-card_period">{period}</span>}
      </p>
      {items.length > 0 && (
        <ul className="pricing-card_features" role="list">
          {items.map((item) => (
            <li key={item.label} className={cx('pricing-card_feature', !item.included && 'excluded')}>
              <span className="pricing-card_icon">
                <Icon name={item.included ? 'check' : 'minus'} />
              </span>
              <span>
                {!item.included && <span className="pricing-card_hidden">{excludedLabel} </span>}
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      )}
      {(cta || footer) && (
        <div className="pricing-card_footer">
          {footer ?? (
            <Button
              className="pricing-card_cta"
              to={to}
              linkAs={linkAs}
              main={featured}
              plain={featured}
              onClick={onSelect}
            >
              {cta}
            </Button>
          )}
        </div>
      )}
    </article>
  )
}
