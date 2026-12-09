# Avatar

A person's picture, or their initials when there's none or it fails to load.
`square` for organizations and teams. An optional status dot.

## Usage

```vue
<Avatar name="Ada Lovelace" src="/ada.jpg" size="large" status="online" />
<Avatar name="Acme Corp" square />
```

```tsx
<Avatar name="Ada Lovelace" src="/ada.jpg" size="large" status="online" />
```

```html
<span class="avatar large" role="img" aria-label="Ada Lovelace (online)">
  <img class="avatar_image" src="/ada.jpg" alt="" />
  <span class="avatar_status online"></span>
</span>
```

## Elements

| Class              | Description                                                          |
| ------------------ | -------------------------------------------------------------------- |
| `.avatar`          | Block — `<span>`                                                     |
| `.avatar_image`    | The picture, covering the avatar                                     |
| `.avatar_initials` | Up to two initials, trimmed to the capitals so they center optically |
| `.avatar_status`   | Dot at the bottom end, with a ring of the surface                    |

## Modifiers

| Class                                      | On               | Description                         |
| ------------------------------------------ | ---------------- | ----------------------------------- |
| `.small` / `.large` / `.xlarge`            | `.avatar`        | 1.5rem / 3rem / 4rem (default 2rem) |
| `.square`                                  | `.avatar`        | Rounded square                      |
| `.online` / `.busy` / `.away` / `.offline` | `.avatar_status` | Success, danger, warning, muted     |

## Props

| Vue prop       | React prop    | Type                                         | Description                                                       |
| -------------- | ------------- | -------------------------------------------- | ----------------------------------------------------------------- |
| `name`         | `name`        | `string`                                     | Required: initials and accessible name                            |
| `src`          | `src`         | `string`                                     | Picture URL                                                       |
| `size`         | `size`        | `'small' \| 'medium' \| 'large' \| 'xlarge'` | Default `medium`                                                  |
| `square`       | `square`      | `boolean`                                    |                                                                   |
| `status`       | `status`      | `'online' \| 'busy' \| 'away' \| 'offline'`  |                                                                   |
| `status-label` | `statusLabel` | `string`                                     | Read after the name; default: the status                          |
| `decorative`   | `decorative`  | `boolean`                                    | Hidden from assistive technology (the name is visible next to it) |

Default slot / children: content over it, e.g. a floating [Badge](./badge.md)
(the avatar is its positioned parent).

## Accessibility

- `role="img"` named "Name (status)": the status isn't conveyed by the dot's
  color alone.
- `decorative` next to the visible name (UserCard, a table cell) avoids reading
  the name twice.

## Custom properties

| Variable            | Default                                        |
| ------------------- | ---------------------------------------------- |
| `--od-avatar-size`  | `2rem` (set by the size modifiers)             |
| `--od-avatar-bg`    | `var(--od-color-primary-soft)`                 |
| `--od-avatar-color` | `var(--od-color-primary)` (initials)           |
| `--od-avatar-ring`  | `var(--od-color-surface)` (status dot, groups) |
