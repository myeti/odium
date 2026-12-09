# NotificationList

A list of notifications ([NotificationItem](./notification-item.md)s),
optionally grouped by [NotificationGroup](./notification-group.md)s ("Today",
"Earlier"…), under a header: a [Heading](./heading.md) with a title and
actions ("Mark all read"). It has no surface of its own: put it in a
[Panel](./panel.md), a popover, a page… Given a height, its items scroll under
the header, and the groups' labels stick to the top.

## Usage

```vue
<NotificationList title="Notifications">
  <template #actions>
    <Button small soft @click="markAllRead">Mark all read</Button>
  </template>
  <NotificationGroup label="Today">
    <NotificationItem title="Export ready" message="Revenue — Q4.csv is ready." time="3 h"
      datetime="2026-12-08T07:12" :icon="DownloadIcon" to="/exports" new />
    <NotificationItem title="API errors above threshold" time="2 min" :icon="AlertIcon" important danger new>
      5xx responses reached 4.2% on eu-west-1.
    </NotificationItem>
  </NotificationGroup>
  <NotificationGroup label="Earlier">
    <NotificationItem title="Léa invited you to “Growth”" :avatar="lea.avatar" time="Dec 2">
      <template #actions>
        <Button small soft>Decline</Button>
        <Button small main plain>Join</Button>
      </template>
    </NotificationItem>
  </NotificationGroup>
</NotificationList>
```

```tsx
<NotificationList
  title="Notifications"
  actions={
    <Button small soft onClick={markAllRead}>
      Mark all read
    </Button>
  }
>
  <NotificationGroup label="Today">
    <NotificationItem
      title="Export ready"
      message="Revenue — Q4.csv is ready."
      time="3 h"
      icon={<DownloadIcon />}
      to="/exports"
      new
    />
  </NotificationGroup>
</NotificationList>
```

```html
<div class="notification-list">
  <div class="heading notification-list_header">
    <div class="heading_left">
      <div class="heading_text"><h3 class="heading_title">Notifications</h3></div>
    </div>
    <div class="heading_right"><button class="button soft small" type="button">…</button></div>
  </div>
  <ul class="notification-list_items" role="list" aria-label="Notifications">
    <li class="notification-group">…</li>
  </ul>
</div>
```

## Elements

| Class                       | Description                                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------------------ |
| `.notification-list`        | Block — `<div>`; a size container                                                                |
| `.notification-list_header` | A [Heading](./heading.md) of level 3; the actions are its `right`. Shown with a title or actions |
| `.notification-list_items`  | `<ul role="list">`: NotificationGroups or NotificationItems; scrolls                             |

## Props

| Vue            | React      | Type        | Description                                       |
| -------------- | ---------- | ----------- | ------------------------------------------------- |
| `title`        | `title`    | `string`    | `<h3>`                                            |
| `label`        | `label`    | `string`    | The list's accessible name; defaults to the title |
| `actions` slot | `actions`  | `ReactNode` | Header content on the inline-end                  |
| default slot   | `children` |             | Groups or items                                   |

## Layout

- The list fills at most its parent's height (`max-block-size: 100%`, or
  `--od-notification-list-max-height`): give the parent a height, and the
  items scroll (with `overscroll-behavior: contain`).
- Narrower than `28rem`, the items' actions move under their text.

## Accessibility

- A `<ul role="list">` (Safari drops list semantics with `list-style: none`)
  named by the title (or `label`), so screen readers announce the count.
  Groups are list items holding a nested, labelled list.
- The title is an `<h3>`, like a Panel's.
- Keyboard: Tab goes through the item links and actions in reading order.
- When new notifications arrive while the list is open, announce them
  separately (e.g. a toast or a status message): the list isn't a live region.

## Custom properties

| Variable                            | Default |
| ----------------------------------- | ------- |
| `--od-notification-list-max-height` | `100%`  |
