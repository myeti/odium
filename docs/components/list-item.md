# ListItem

A row of a [List](./list.md): a leading icon or avatar, a title and subtitle,
trailing meta text and actions. With `to`, the whole row is a link.

## Usage

```vue
<ListItem title="Ada Lovelace" subtitle="Analyst" avatar meta="2 min ago">
  <template #actions>
    <Button small soft aria-label="Edit Ada Lovelace" :icon-left="PencilIcon" />
  </template>
</ListItem>
<ListItem title="Report.pdf" subtitle="2.4 MB" :icon="FileIcon" to="/files/report" />
<ListItem title="Inbox" :icon="MailIcon" meta="12" selected />
```

```tsx
<ListItem title="Ada Lovelace" avatar="/ada.jpg" meta="2 min ago" actions={<EditButton />} />
<ListItem title="Report.pdf" icon={<FileIcon />} to="/files/report" linkAs={Link} />
```

```html
<li class="list-item">
  <span class="list-item_avatar"><span aria-hidden="true">AL</span></span>
  <span class="list-item_text">
    <span class="list-item_title"><a class="list-item_link" href="/people/ada">Ada Lovelace</a></span>
    <span class="list-item_subtitle">Analyst</span>
  </span>
  <span class="list-item_meta">2 min ago</span>
  <span class="list-item_actions">…</span>
</li>
```

## Elements

| Class                 | Description                                               |
| --------------------- | --------------------------------------------------------- |
| `.list-item`          | Block — `<li>`                                            |
| `.list-item_leading`  | Leading slot or icon                                      |
| `.list-item_avatar`   | Round avatar: image, or initials of the title             |
| `.list-item_text`     | Title, subtitle and the default slot                      |
| `.list-item_title`    | Title                                                     |
| `.list-item_link`     | With `to`: the title's link, stretched over the whole row |
| `.list-item_subtitle` | Subtitle                                                  |
| `.list-item_meta`     | Trailing text, tabular digits                             |
| `.list-item_actions`  | Trailing actions, above the stretched link                |

## Modifiers

| Class       | Applies to   | Description                                          |
| ----------- | ------------ | ---------------------------------------------------- |
| `.selected` | `.list-item` | Tinted with the primary color; `aria-current="true"` |

## Props

| Vue slot / prop | React prop | Type                                             | Description                                                 |
| --------------- | ---------- | ------------------------------------------------ | ----------------------------------------------------------- |
| `title`         | `title`    | `string`                                         | Required                                                    |
| `subtitle`      | `subtitle` | `string`                                         |                                                             |
| `icon`          | `icon`     | Vue: `string \| Component` · React: `ReactNode`  | A string is an image URL                                    |
| `avatar`        | `avatar`   | `string \| true`                                 | Image URL, or `true` for the title's initials (as UserCard) |
| `leading` slot  | `leading`  | `ReactNode`                                      | Replaces the icon / avatar                                  |
| `meta`          | `meta`     | `string`                                         | Trailing text                                               |
| `actions` slot  | `actions`  | `ReactNode`                                      | Trailing buttons                                            |
| default slot    | `children` |                                                  | Extra content under the subtitle                            |
| `to`            | `to`       | Vue: `string \| RouteLocation` · React: `string` | The row is a link                                           |
| —               | `linkAs`   | `ElementType`                                    | Router link (defaults to MainMenu's `linkAs`, then `<a>`)   |
| `selected`      | `selected` | `boolean`                                        | Selected modifier                                           |

Leading content: the slot, else the avatar, else the icon.

## Accessibility

- With `to`, only the title is a link (its accessible name); a pseudo-element
  stretches it over the row, so the actions remain separate, focusable buttons
  — never interactive content inside a link. The row shows the link's focus
  ring.
- Icons and avatars are decorative; icon-only actions need an `aria-label`
  naming the item ("Edit Ada Lovelace").
- `selected` sets `aria-current="true"` and isn't conveyed by color alone for
  assistive technology.

## Custom properties

| Variable                     | Default                                                                                         |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| `--od-list-item-avatar-size` | `2rem`                                                                                          |
| `--od-list-item-padding`     | `var(--od-space-s) var(--od-space-m)`; `var(--od-space-xs) var(--od-space-s)` in a compact List |
