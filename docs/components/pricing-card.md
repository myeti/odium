# PricingCard

A plan: name, price and period, description, a list of features with check
marks, and a call to action. Same surface as a [Panel](./panel.md);
`featured` highlights it with the main tone.

## Usage

```vue
<PricingCard
  name="Pro"
  price="$29"
  period="/ user / month"
  :features="['Unlimited dashboards', 'Alerts', { label: 'SSO', included: false }]"
  cta="Choose Pro"
  featured
  badge="Most popular"
  @select="choose('pro')"
/>
```

```tsx
<PricingCard
  name="Pro"
  price="$29"
  period="/ user / month"
  features={features}
  cta="Choose Pro"
  featured
  badge="Most popular"
  onSelect={() => choose('pro')}
/>
```

```html
<article class="pricing-card featured">
  <div class="pricing-card_header">
    <h3 class="pricing-card_name">Pro</h3>
    <span class="pricing-card_badge">Most popular</span>
  </div>
  <p class="pricing-card_price">
    <span class="pricing-card_amount">$29</span>
    <span class="pricing-card_period">/ user / month</span>
  </p>
  <ul class="pricing-card_features" role="list">
    <li class="pricing-card_feature">
      <span class="pricing-card_icon"><svg aria-hidden="true">…</svg></span>
      <span>Alerts</span>
    </li>
    <li class="pricing-card_feature excluded">
      <span class="pricing-card_icon"><svg aria-hidden="true">…</svg></span>
      <span><span class="pricing-card_hidden">Not included: </span>SSO</span>
    </li>
  </ul>
  <div class="pricing-card_footer">
    <button class="button main plain pricing-card_cta" type="button">
      <span class="button_label">Choose Pro</span>
    </button>
  </div>
</article>
```

## Elements

| Class                       | Description                                        |
| --------------------------- | -------------------------------------------------- |
| `.pricing-card`             | Block — `<article>`                                |
| `.pricing-card_header`      | Name and badge                                     |
| `.pricing-card_name`        | `<h3>`                                             |
| `.pricing-card_badge`       | Pill at the inline-end ("Most popular")            |
| `.pricing-card_description` | Muted text                                         |
| `.pricing-card_price`       | Amount and period                                  |
| `.pricing-card_amount`      | Large, bold, tabular digits                        |
| `.pricing-card_period`      | Muted                                              |
| `.pricing-card_features`    | `<ul role="list">`, grows so CTAs of a row line up |
| `.pricing-card_feature`     | A feature                                          |
| `.pricing-card_icon`        | ✓ (included) or − (excluded)                       |
| `.pricing-card_hidden`      | Visually hidden "Not included:" prefix             |
| `.pricing-card_footer`      | Call to action (or the footer slot)                |
| `.pricing-card_cta`         | The [Button](./button.md), full width              |

## Modifiers

| Class       | Applies to              | Description                                                                         |
| ----------- | ----------------------- | ----------------------------------------------------------------------------------- |
| `.featured` | `.pricing-card`         | Primary border and ring, faint primary wash, larger shadow; the CTA is `main plain` |
| `.excluded` | `.pricing-card_feature` | Muted, with a − icon                                                                |

## Props

| Vue slot / prop  | React prop      | Type                                             | Default           | Description                        |
| ---------------- | --------------- | ------------------------------------------------ | ----------------- | ---------------------------------- |
| `name`           | `name`          | `string`                                         |                   | Required                           |
| `price`          | `price`         | Vue: `string \| number` · React: `ReactNode`     |                   | Required, shown as is              |
| `period`         | `period`        | `string`                                         |                   | "/ month"                          |
| `description`    | `description`   | `string`                                         |                   |                                    |
| `features`       | `features`      | `(string \| { label, included?: boolean })[]`    | `[]`              | A string is included               |
| `cta`            | `cta`           | `string`                                         |                   | Button text; no button without it  |
| `to`             | `to`            | Vue: `string \| RouteLocation` · React: `string` |                   | The CTA is a link                  |
| event `select`   | `onSelect`      | `() => void`                                     |                   | CTA clicked                        |
| `featured`       | `featured`      | `boolean`                                        | `false`           |                                    |
| `badge`          | `badge`         | `string`                                         |                   |                                    |
| `excluded-label` | `excludedLabel` | `string`                                         | `'Not included:'` | Hidden prefix of excluded features |
| `footer` slot    | `footer`        | `ReactNode`                                      |                   | Replaces the CTA                   |
| —                | `linkAs`        | `ElementType`                                    |                   | Router link for the CTA            |

## Accessibility

- An `<article>` with the plan name as `<h3>`.
- Excluded features are announced as "Not included: …" — not only muted.
- The check / minus icons are decorative. The CTA is a native button or link.
- `featured` is also conveyed by the badge text, when given.

## Custom properties

| Variable                    | Default                                                     |
| --------------------------- | ----------------------------------------------------------- |
| `--od-pricing-card-bg`      | `var(--od-color-surface)`                                   |
| `--od-pricing-card-shadow`  | `var(--od-shadow-m)`; `var(--od-shadow-l)` with `.featured` |
| `--od-pricing-card-padding` | `var(--od-space-l)`                                         |
