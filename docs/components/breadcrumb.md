# Breadcrumb

The trail from the root to the current page. The last item is the current
page. Beyond `max` items, the middle ones collapse into a "…" button that
reveals them.

## Usage

```vue
<Breadcrumb
  :items="[
    { label: 'Home', to: '/', icon: HomeIcon },
    { label: 'Projects', to: '/projects' },
    { label: 'Website redesign' },
  ]"
/>
```

```tsx
<Breadcrumb
  items={[
    { label: 'Home', to: '/', icon: <HomeIcon /> },
    { label: 'Projects', to: '/projects' },
    { label: 'Website redesign' },
  ]}
  linkAs={Link}
/>
```

```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <ol class="breadcrumb_list">
    <li class="breadcrumb_item">
      <a class="breadcrumb_link" href="/">
        <span class="breadcrumb_icon"><svg aria-hidden="true">…</svg></span>
        <span class="breadcrumb_label">Home</span>
      </a>
    </li>
    <li class="breadcrumb_item">
      <button class="breadcrumb_more" type="button" aria-label="Show all items">…</button>
    </li>
    <li class="breadcrumb_item">
      <span class="breadcrumb_link" aria-current="page"><span class="breadcrumb_label">Website redesign</span></span>
    </li>
  </ol>
</nav>
```

## Elements

| Class               | Description                                                            |
| ------------------- | ---------------------------------------------------------------------- |
| `.breadcrumb`       | Block — `<nav>`                                                        |
| `.breadcrumb_list`  | `<ol>`; wraps on narrow screens                                        |
| `.breadcrumb_item`  | `<li>`; from the second one, a chevron separator before it (CSS)       |
| `.breadcrumb_link`  | `<a>` with `to`, `<span>` otherwise; `aria-current="page"` on the last |
| `.breadcrumb_icon`  | Item icon                                                              |
| `.breadcrumb_label` | Item text, truncated beyond `--od-breadcrumb-max-width`                |
| `.breadcrumb_more`  | The "…" button replacing the collapsed items                           |

No modifiers.

## Props

| Vue prop     | React prop  | Type                      | Description                                                                                                        |
| ------------ | ----------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `items`      | `items`     | `{ label, to?, icon? }[]` | From the root to the current page. `icon`: Vue `string \| Component`, React `ReactNode` (a string is an image URL) |
| `max`        | `max`       | `number`                  | Default `4`. Beyond, shows the first item, "…" and the last `max - 1`                                              |
| `label`      | `label`     | `string`                  | Default `Breadcrumb`: the landmark's name                                                                          |
| `more-label` | `moreLabel` | `string`                  | Default `Show all items`: the "…" button's name                                                                    |
| —            | `linkAs`    | `ElementType`             | Router link (defaults to MainMenu's `linkAs`, then `<a>`)                                                          |

With vue-router, items with `to` are `RouterLink`s.

## Accessibility

- A `<nav>` landmark named "Breadcrumb", around an ordered list: screen
  readers announce the number of levels.
- The last item has `aria-current="page"`; it's a link only if it has `to`.
- The separators are drawn in CSS with an empty `content`: they aren't read.
  They're mirrored in right-to-left.
- The "…" button reveals the collapsed items and moves the focus to the first
  revealed link; the trail collapses again when `items` changes (navigation).
- Links and the button are at least 1.5rem high (WCAG 2.5.8), with a visible
  `:focus-visible` ring.

## Custom properties

| Variable                    | Default                                        |
| --------------------------- | ---------------------------------------------- |
| `--od-breadcrumb-max-width` | `15rem` — of an item's label before truncating |
