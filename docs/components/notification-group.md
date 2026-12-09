# NotificationGroup

A labelled group of [NotificationItem](./notification-item.md)s in a
[NotificationList](./notification-list.md) — "Today", "Yesterday",
"Earlier"… Its small label sticks to the top of the list while its items
scroll.

## Usage

```vue
<NotificationGroup label="Today">
  <NotificationItem title="Export ready" time="3 h" />
</NotificationGroup>
```

```tsx
<NotificationGroup label="Today">
  <NotificationItem title="Export ready" time="3 h" />
</NotificationGroup>
```

```html
<li class="notification-group">
  <div class="notification-group_label" id="ng-1">Today</div>
  <ul class="notification-group_items" role="list" aria-labelledby="ng-1">
    <li class="notification-item">…</li>
  </ul>
</li>
```

## Elements

| Class                       | Description                             |
| --------------------------- | --------------------------------------- |
| `.notification-group`       | Block — `<li>` of the list              |
| `.notification-group_label` | Small uppercase label, sticky           |
| `.notification-group_items` | `<ul role="list">` of NotificationItems |

## Props

| Vue          | React      | Type     | Description |
| ------------ | ---------- | -------- | ----------- |
| `label`      | `label`    | `string` | Required    |
| default slot | `children` |          | Items       |

## Accessibility

- A list item of the NotificationList holding a nested list labelled by the
  group's label (`aria-labelledby`): screen readers announce "Today, list,
  3 items".
- The label isn't a heading, to keep the page outline light.

## Custom properties

| Variable                     | Default                                                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `--od-notification-group-bg` | `var(--od-panel-bg, var(--od-color-surface))` — the label's background, which covers the scrolled items: match the list's background |
