# UserCard

A card (border, shadow) with avatar, username and email, optionally linking
to a route. Goes in the
[MainMenu](./main-menu.md) footer. When the menu is retracted, only the avatar
remains.

## Usage

```vue
<UserCard username="Ada Lovelace" email="ada@acme.dev" avatar="/ada.jpg" to="/profile" />
```

```html
<a class="user-card" href="/profile">
  <span class="avatar user-card_avatar" aria-hidden="true"><img class="avatar_image" src="/ada.jpg" alt="" /></span>
  <span class="user-card_text">
    <span class="user-card_name">Ada Lovelace</span>
    <span class="user-card_email">ada@acme.dev</span>
  </span>
</a>
```

## Elements

| Class               | Description                                               |
| ------------------- | --------------------------------------------------------- |
| `.user-card`        | Block — `<a>` / router link with `to`, `<div>` otherwise  |
| `.user-card_avatar` | An [Avatar](./avatar.md) (decorative): image, or initials |
| `.user-card_text`   | Name + email wrapper                                      |
| `.user-card_name`   | Username                                                  |
| `.user-card_email`  | Email                                                     |

## Props

| Prop       | Type                                             | Description                           |
| ---------- | ------------------------------------------------ | ------------------------------------- |
| `username` | `string`                                         | Required                              |
| `email`    | `string`                                         |                                       |
| `avatar`   | `string`                                         | Image URL; falls back to the initials |
| `to`       | Vue: `string \| RouteLocation` · React: `string` | Route                                 |

## Accessibility

The avatar is decorative; the username is the accessible name, announced even
when retracted.

## Custom properties

| Variable                     | Default                          |
| ---------------------------- | -------------------------------- |
| `--od-user-card-avatar-size` | `2rem`                           |
| `--od-user-card-bg`          | `var(--od-color-surface-raised)` |
| `--od-user-card-shadow`      | `var(--od-shadow-s)`             |
