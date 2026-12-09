# ActionCard

A card that is entirely a link (`to`) or a button: an icon, a title, a
description and an arrow. For "get started" grids and shortcuts. Same surface
as a [Panel](./panel.md); lifts with a larger shadow on hover.

## Usage

```vue
<ActionCard title="Import data" description="CSV, Excel or a database." :icon="UploadIcon" @click="openImport" />
<ActionCard title="Invite your team" :icon="UserPlusIcon" success to="/team/invite" />
```

```tsx
<ActionCard title="Import data" description="CSV, Excel or a database." icon={<UploadIcon />} onClick={openImport} />
<ActionCard title="Invite your team" icon={<UserPlusIcon />} success to="/team/invite" linkAs={Link} />
```

```html
<a class="action-card success" href="/team/invite">
  <span class="action-card_icon"><svg aria-hidden="true">…</svg></span>
  <span class="action-card_text">
    <span class="action-card_title">Invite your team</span>
    <span class="action-card_description">Share dashboards with your colleagues.</span>
  </span>
  <span class="action-card_arrow"><svg aria-hidden="true">…</svg></span>
</a>
```

## Elements

| Class                      | Description                                             |
| -------------------------- | ------------------------------------------------------- |
| `.action-card`             | Block — `<a>`, router link, or `<button type="button">` |
| `.action-card_icon`        | Icon on a tinted square, in the card's tone             |
| `.action-card_text`        | Title and description                                   |
| `.action-card_title`       | Title                                                   |
| `.action-card_description` | Muted text                                              |
| `.action-card_arrow`       | Chevron, mirrored in RTL; nudges forward on hover       |

## Modifiers

| Class                                              | Description                                                                  |
| -------------------------------------------------- | ---------------------------------------------------------------------------- |
| `.main`, `.danger`, `.warn`, `.success`, `.invert` | Tone of the icon ([tones](../../sass/tools/_tones.scss)); primary by default |

## Props

| Vue slot / prop                               | React prop    | Type                                             | Description                                               |
| --------------------------------------------- | ------------- | ------------------------------------------------ | --------------------------------------------------------- |
| `title`                                       | `title`       | `string`                                         | Required                                                  |
| `description`                                 | `description` | `string`                                         |                                                           |
| `icon` / slot `icon`                          | `icon`        | Vue: `string \| Component` · React: `ReactNode`  | A string is an image URL                                  |
| `to`                                          | `to`          | Vue: `string \| RouteLocation` · React: `string` | Renders a link; otherwise a button                        |
| `disabled`                                    | `disabled`    | `boolean`                                        | A disabled link renders as a disabled button              |
| `main`, `danger`, `warn`, `success`, `invert` | same          | `boolean`                                        | Tone                                                      |
| —                                             | `linkAs`      | `ElementType`                                    | Router link (defaults to MainMenu's `linkAs`, then `<a>`) |

Other attributes (`@click` / `onClick`, `aria-*`…) go to the link or button.

## Accessibility

- One focusable element: its name is the title followed by the description.
- Titles and descriptions are `<span>`s: a button can't contain headings.
- The icon and the arrow are decorative. Visible `:focus-visible` ring.

## Custom properties

| Variable                  | Default                                                                   |
| ------------------------- | ------------------------------------------------------------------------- |
| `--od-action-card-bg`     | `var(--od-color-surface)`                                                 |
| `--od-action-card-shadow` | `var(--od-shadow-m)` (`var(--od-shadow-l)` on hover)                      |
| `--od-action-card-tone`   | the tone (`--od-tone`), set by the style modifiers — override on the card |
