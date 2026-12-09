# Panel

A card-like container: a header (a [Heading](./heading.md) with a title, an
optional subtitle and actions), a body, and an optional footer. It fills its grid cell, so panels in
a [Grid](./grid.md) row share their height.

## Usage

```vue
<Panel title="Revenue" subtitle="Last 30 days">
  <template #header>
    <Button soft aria-label="More" :icon-left="MoreIcon" />
  </template>

  <RevenueChart />

  <template #footer>
    <Button small main plain>Export</Button>
  </template>
</Panel>
```

```tsx
<Panel title="Revenue" subtitle="Last 30 days" header={<MoreButton />} footer={<ExportButton />}>
  <RevenueChart />
</Panel>
```

```html
<section class="panel">
  <div class="heading panel_header">
    <div class="heading_left">
      <div class="heading_text">
        <h3 class="heading_title">Revenue</h3>
        <p class="heading_subtitle">Last 30 days</p>
      </div>
    </div>
    <div class="heading_right">…</div>
  </div>
  <div class="panel_body">…</div>
  <footer class="panel_footer">…</footer>
</section>
```

## Elements

| Class           | Description                                                                                                                |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `.panel`        | Block — `<section>`                                                                                                        |
| `.panel_header` | A [Heading](./heading.md) of level 3 (`<h3>`); the header slot is its `right`. Shown with a title, subtitle or header slot |
| `.panel_body`   | Default slot; grows to fill the panel                                                                                      |
| `.panel_footer` | Footer slot: separated by a rule, content aligned to the end                                                               |

## Props

| Vue slot / prop | React prop | Type        | Description                                 |
| --------------- | ---------- | ----------- | ------------------------------------------- |
| `title`         | `title`    | `string`    | `<h3>`                                      |
| `subtitle`      | `subtitle` | `string`    |                                             |
| `header` slot   | `header`   | `ReactNode` | Header content on the inline-end (actions…) |
| default slot    | `children` |             | Body                                        |
| `footer` slot   | `footer`   | `ReactNode` | Footer                                      |

## Tones

`main`, `danger`, `warn`, `success`, `invert` and `soft`, `plain` — as on
[Button](./button.md) ([Tones](../conventions.md#tones)): a style colors the border and tints the background; `.soft` tints without a border; `.plain` fills with the tone (contrasting text). Boolean props
in Vue and React.

## Accessibility

- The title is an `<h3>`: under the page's `<h1>` (PageHeader) and the `<h2>`
  of the [Heading](./heading.md)s dividing the page.
- A `<section>` without an accessible name, so dashboards full of panels don't
  multiply landmarks; the heading gives the structure.

## Custom properties

| Variable             | Default                                |
| -------------------- | -------------------------------------- |
| `--od-panel-bg`      | `var(--od-color-surface)`              |
| `--od-panel-shadow`  | `var(--od-shadow-m)` (as the MainMenu) |
| `--od-panel-padding` | `var(--od-space-m)`                    |
