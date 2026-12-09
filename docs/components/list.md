# List

A vertical list of [ListItem](./list-item.md)s: people, files, resources,
settings…

## Usage

```vue
<List divided>
  <ListItem title="Ada Lovelace" subtitle="Analyst" avatar meta="2 min ago" />
  <ListItem title="Production database" :icon="DatabaseIcon" to="/db/prod" />
</List>
```

```tsx
<List divided interactive>
  <ListItem title="Ada Lovelace" subtitle="Analyst" avatar meta="2 min ago" />
</List>
```

```html
<ul class="list divided" role="list">
  <li class="list-item">…</li>
</ul>
```

## Elements

| Class   | Description                |
| ------- | -------------------------- |
| `.list` | Block — `<ul role="list">` |

## Modifiers

| Class          | Description                                          |
| -------------- | ---------------------------------------------------- |
| `.divided`     | Rules between items, square corners                  |
| `.interactive` | Items highlight on hover (items with `to` always do) |
| `.compact`     | Smaller item padding and gaps                        |

## Props

| Prop          | Type      | Description |
| ------------- | --------- | ----------- |
| `divided`     | `boolean` | Separators  |
| `interactive` | `boolean` | Hover rows  |
| `compact`     | `boolean` | Density     |

Default slot / `children`: the ListItems. React forwards other attributes to
the `<ul>`.

## Accessibility

- A `<ul>` with an explicit `role="list"`: Safari removes the list semantics
  of lists without bullets.
- `.interactive` is only a visual cue: make the items actionable with `to`
  (links) or actions, not with click handlers on the row.

## Custom properties

| Variable        | Default                                          |
| --------------- | ------------------------------------------------ |
| `--od-list-gap` | `0` — space between items (none with `.divided`) |
