# AvatarGroup

Overlapping [Avatars](./avatar.md); beyond `max`, a "+N" counter.

## Usage

```vue
<AvatarGroup :items="[{ name: 'Ada Lovelace' }, { name: 'Alan Turing', src: '/alan.jpg' }]" :max="4" label="Team" />
```

```tsx
<AvatarGroup items={team} max={4} label="Team" size="small" />
```

```html
<ul class="avatar-group" aria-label="Team">
  <li>
    <span class="avatar" role="img" aria-label="Ada Lovelace"
      ><span class="avatar_initials" aria-hidden="true">AL</span></span
    >
  </li>
  <li>
    <span class="avatar avatar-group_more" role="img" aria-label="3 more"
      ><span class="avatar_initials" aria-hidden="true">+3</span></span
    >
  </li>
</ul>
```

## Elements

| Class                | Description                 |
| -------------------- | --------------------------- |
| `.avatar-group`      | Block — `<ul>`              |
| `.avatar-group_more` | The "+N" counter, an avatar |

## Modifiers

| Class               | On              | Description             |
| ------------------- | --------------- | ----------------------- |
| `.small` / `.large` | `.avatar-group` | Size of all its avatars |

## Props

| Vue prop     | React prop  | Type                             | Description                                      |
| ------------ | ----------- | -------------------------------- | ------------------------------------------------ |
| `items`      | `items`     | `{ name, src? }[]`               |                                                  |
| `max`        | `max`       | `number`                         | Default `5`: avatars shown, the counter included |
| `size`       | `size`      | `'small' \| 'medium' \| 'large'` |                                                  |
| `label`      | `label`     | `string`                         | The list's accessible name                       |
| `more-label` | `moreLabel` | `string`                         | Default `{count} more`                           |

## Accessibility

A list: screen readers announce the number of people; each avatar is named,
and the counter says how many more.

## Custom properties

| Variable                    | Default                |
| --------------------------- | ---------------------- |
| `--od-avatar-group-overlap` | 25% of the avatar size |
