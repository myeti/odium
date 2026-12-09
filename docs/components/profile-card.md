# ProfileCard

A person: avatar, name, role, a short text, a row of stats and actions. Same
surface as a [Panel](./panel.md). Centered when narrow; from `26rem` wide
(container query), the avatar sits beside the name.

## Usage

```vue
<ProfileCard
  name="Ada Lovelace"
  role="Lead analyst"
  :stats="[
    { label: 'Reports', value: 128 },
    { label: 'Teams', value: 4 },
  ]"
>
  Writes the dashboards everyone else reads.
  <template #actions>
    <Button small main plain>Follow</Button>
  </template>
</ProfileCard>
```

```tsx
<ProfileCard name="Ada Lovelace" role="Lead analyst" avatar="/ada.jpg" stats={stats} actions={<FollowButton />}>
  Writes the dashboards everyone else reads.
</ProfileCard>
```

```html
<article class="profile-card">
  <div class="profile-card_header">
    <span class="avatar profile-card_avatar" aria-hidden="true"
      ><span class="avatar_initials" aria-hidden="true">AL</span></span
    >
    <div class="profile-card_identity">
      <h3 class="profile-card_name">Ada Lovelace</h3>
      <p class="profile-card_role">Lead analyst</p>
    </div>
  </div>
  <div class="profile-card_body">Writes the dashboards everyone else reads.</div>
  <dl class="profile-card_stats">
    <div class="profile-card_stat">
      <dt class="profile-card_stat-label">Reports</dt>
      <dd class="profile-card_stat-value">128</dd>
    </div>
  </dl>
  <div class="profile-card_actions">…</div>
</article>
```

## Elements

| Class                      | Description                                                           |
| -------------------------- | --------------------------------------------------------------------- |
| `.profile-card`            | Block — `<article>`, a size container                                 |
| `.profile-card_header`     | Avatar and identity                                                   |
| `.profile-card_avatar`     | An [Avatar](./avatar.md) (decorative): image, or initials of the name |
| `.profile-card_identity`   | Name and role                                                         |
| `.profile-card_name`       | `<h3>`                                                                |
| `.profile-card_role`       | Muted text                                                            |
| `.profile-card_body`       | Default slot                                                          |
| `.profile-card_stats`      | `<dl>`: equal columns separated by rules                              |
| `.profile-card_stat`       | A label / value pair; the value is shown above                        |
| `.profile-card_stat-label` | `<dt>`                                                                |
| `.profile-card_stat-value` | `<dd>`, tabular digits                                                |
| `.profile-card_actions`    | Actions                                                               |

## Props

| Vue slot / prop | React prop | Type                         | Description                                       |
| --------------- | ---------- | ---------------------------- | ------------------------------------------------- |
| `name`          | `name`     | `string`                     | Required                                          |
| `role`          | `role`     | `string`                     | Job, team…                                        |
| `avatar`        | `avatar`   | `string`                     | Image URL; falls back to the name's initials      |
| `stats`         | `stats`    | `{ label: string, value }[]` | Value: Vue `string \| number` · React `ReactNode` |
| default slot    | `children` |                              | Short text                                        |
| `actions` slot  | `actions`  | `ReactNode`                  | Buttons                                           |

React: `role` is the person's role, not the ARIA role.

## Accessibility

- An `<article>` with the name as `<h3>`; the avatar is decorative.
- Stats are a description list: each label is read before its value, whatever
  the visual order.

## Custom properties

| Variable                        | Default                   |
| ------------------------------- | ------------------------- |
| `--od-profile-card-avatar-size` | `4rem`                    |
| `--od-profile-card-bg`          | `var(--od-color-surface)` |
| `--od-profile-card-shadow`      | `var(--od-shadow-m)`      |
| `--od-profile-card-padding`     | `var(--od-space-l)`       |
