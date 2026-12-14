# Heading

The library's title row: a title with an optional subtitle, and `left`,
`center` and `right` slots. Used on its own to divide a page into parts —
with more room above it than below, the content following it — and inside
[PageHeader](./page-header.md) for the page's own title.

The title's level (`<h1>`–`<h6>`) also sets its size: `xxl` for 1, `xl` for 2
(default), `l` for 3, `m` below.

Levels 2 and 3 divide a page: room above (`xxl`) and below (`xl`). Levels 4
to 6 title a group inside a block — the sections of a panel — and have no room
of their own: the layout spaces them (e.g. a `.stack`).

## Usage

```vue
<Heading title="Panels" subtitle="Panels of a row share their height.">
  <template #right>
    <Button small soft :icon-left="PlusIcon">Add panel</Button>
  </template>
</Heading>
<Grid>…</Grid>

<Heading :level="3" title="Details" />
```

```tsx
<Heading title="Panels" subtitle="Panels of a row share their height." right={<AddButton />} />
```

```html
<div class="heading">
  <div class="heading_left">
    <div class="heading_text">
      <h2 class="heading_title">Panels</h2>
      <p class="heading_subtitle">Panels of a row share their height.</p>
    </div>
  </div>
  <div class="heading_right">…</div>
</div>
```

## Elements

| Class               | Description                                                     |
| ------------------- | --------------------------------------------------------------- |
| `.heading`          | Block — the row                                                 |
| `.heading_left`     | Left slot, then the title and subtitle                          |
| `.heading_text`     | Title + subtitle                                                |
| `.heading_title`    | `<h1>`–`<h6>`; sized by its level                               |
| `.heading_subtitle` | Muted text under the title                                      |
| `.heading_center`   | Center slot: truly centered from `tablet`, on its own row below |
| `.heading_right`    | Right slot, on the inline-end                                   |

`left` / `right` follow the reading direction.

## Props

| Vue           | React      | Type                                                  | Default |
| ------------- | ---------- | ----------------------------------------------------- | ------- |
| `title`       | `title`    | `string`                                              |         |
| `subtitle`    | `subtitle` | `string`                                              |         |
| `level`       | `level`    | `1 \| 2 \| 3 \| 4 \| 5 \| 6`                          | `2`     |
| `title-id`    | `titleId`  | `string`                                              |         |
| `flush`       | `flush`    | `boolean` — no room of its own around it (in a Stack) |         |
| `left` slot   | `left`     | `ReactNode`                                           |         |
| `center` slot | `center`   | `ReactNode`                                           |         |
| `right` slot  | `right`    | `ReactNode`                                           |         |

## Tones

`main`, `danger`, `warn`, `success`, `invert` and `soft`, `plain` — as on
[Button](./button.md) ([Tones](../conventions.md#tones)): a style colors the title; `.soft` / `.plain` make the heading a tinted / solid band. Boolean props
in Vue and React.

## Accessibility

Pick the level from the document outline: PageHeader uses `1`, so headings in
the page start at `2`. `titleId` puts an id on the title, so something else
can be named by it (`aria-labelledby`), e.g. a Modal.

## Custom properties

| Variable                    | Default               |
| --------------------------- | --------------------- |
| `--od-heading-space-before` | `var(--od-space-xxl)` |
| `--od-heading-space-after`  | `var(--od-space-xl)`  |

PageHeader replaces this spacing with its own.
