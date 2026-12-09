# NotificationItem

One notification in a [NotificationList](./notification-list.md) or a
[NotificationGroup](./notification-group.md): an avatar or icon, a title, the
time, a message (two lines at most) and optional actions. With `to`, the whole
item — but its actions — is a link.

## Usage

```vue
<NotificationItem
  title="Export ready"
  message="Revenue — Q4 2026.csv is ready to download."
  time="3 h"
  datetime="2026-12-08T07:12"
  :icon="DownloadIcon"
  to="/exports"
  new
/>

<NotificationItem title="API errors above threshold" time="2 min" :icon="AlertIcon" important danger>
  5xx responses reached 4.2% on eu-west-1.
</NotificationItem>

<NotificationItem title="Léa invited you to “Growth”" :avatar="lea.avatar" time="1 h">
  <template #actions>
    <Button small soft>Decline</Button>
    <Button small main plain>Join</Button>
  </template>
</NotificationItem>
```

```tsx
<NotificationItem title="Export ready" message="…" time="3 h" icon={<DownloadIcon />} to="/exports" linkAs={Link} new />
<NotificationItem title="Léa invited you" avatar={lea.avatar} actions={<><Button small soft>Decline</Button><Button small main plain>Join</Button></>} />
```

```html
<li class="notification-item new">
  <a class="notification-item_main" href="/exports">
    <span class="notification-item_media"><svg aria-hidden="true">…</svg></span>
    <span class="notification-item_text">
      <span class="notification-item_title"><span class="notification-item_new">New</span> Export ready</span>
      <span class="notification-item_message">Revenue — Q4 2026.csv is ready to download.</span>
      <time class="notification-item_time" datetime="2026-12-08T07:12">3 h</time>
    </span>
    <span class="notification-item_dot" aria-hidden="true"></span>
  </a>
  <div class="notification-item_actions">…</div>
</li>
```

## Elements

| Class                        | Description                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `.notification-item`         | Block — `<li>`                                                                 |
| `.notification-item_main`    | `<a>`, router link, or `<div>` without `to`                                    |
| `.notification-item_media`   | Round avatar (`<img alt="">`) or icon                                          |
| `.notification-item_text`    | Title and time on the first row, message under them                            |
| `.notification-item_title`   | Title (truncated)                                                              |
| `.notification-item_new`     | Visually hidden "New", before the title of a new item                          |
| `.notification-item_message` | Message, clamped to two lines                                                  |
| `.notification-item_time`    | `<time datetime>`, on the inline-end                                           |
| `.notification-item_dot`     | Unread dot (decorative)                                                        |
| `.notification-item_actions` | Actions slot, outside the link: inline-end, or under the text in a narrow list |

## Modifiers

| Class                                           | Kind   | Description                               |
| ----------------------------------------------- | ------ | ----------------------------------------- |
| `.new`                                          | state  | Unread: dot, bold title, "New" announced  |
| `.important`                                    | accent | A stripe on the inline-start, in the tone |
| (none), `.main`, `.success`, `.warn`, `.danger` | style  | The stripe's tone (accent without one)    |

## Props

| Vue                                 | React                  | Type                                             | Default                                                   |
| ----------------------------------- | ---------------------- | ------------------------------------------------ | --------------------------------------------------------- |
| `title`                             | `title`                | `string`                                         | Required                                                  |
| `message` / default slot            | `message` / `children` | `string` · React: `ReactNode`                    | Phrasing content                                          |
| `time`                              | `time`                 | `string`                                         | Displayed time ("5 min ago")                              |
| `datetime`                          | `datetime`             | `string`                                         | Machine-readable time (ISO 8601)                          |
| `avatar`                            | `avatar`               | `string`                                         | Image URL                                                 |
| `icon`                              | `icon`                 | Vue: `string \| Component` · React: `ReactNode`  | When there's no avatar; a string is an image URL          |
| `to`                                | `to`                   | Vue: `string \| RouteLocation` · React: `string` | The item becomes a link                                   |
| React: `linkAs`                     | `linkAs`               | `ElementType`                                    | Router link (defaults to MainMenu's `linkAs`, then `<a>`) |
| `new`                               | `new`                  | `boolean`                                        |                                                           |
| `important`                         | `important`            | `boolean`                                        |                                                           |
| `main`, `success`, `warn`, `danger` | same                   | `boolean`                                        | Stripe tone                                               |
| `new-label` / `newLabel`            | `newLabel`             | `string`                                         | `'New'`                                                   |
| `actions` slot                      | `actions`              | `ReactNode`                                      |                                                           |

Vue also has a `media` slot for custom avatar content.

## Accessibility

- A list item; with `to`, one link whose name is the title, message and time.
  The actions sit outside the link (no nested interactive elements) and come
  after it in the tab order. Icon-only actions need an `aria-label` that names
  the notification (`Delete “Export ready”`).
- Unread isn't conveyed by the dot alone: the title is bolder and a visually
  hidden `newLabel` is read before it.
- The time is a `<time datetime>`; keep `time` short and relative.
- The `important` stripe is an accent only: say what matters in the title.
- The avatar and icon are decorative (`alt=""` / `aria-hidden`).

## Custom properties

| Variable                            | Default                                 |
| ----------------------------------- | --------------------------------------- |
| `--od-notification-item-media-size` | `2.25rem`                               |
| `--od-tone`                         | set by the style modifiers, on the item |
