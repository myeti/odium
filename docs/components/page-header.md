# PageHeader

The page's title row: a [Heading](./heading.md) of level 1 (`<h1>`, `xxl`)
with an optional subtitle and `left`, `center` and `right` slots. Goes in the
[Page](./page.md) header slot.

A plain row — no border, shadow or background — lined up with the
[MainMenu](./main-menu.md): same top gap and same height as the menu's header,
so the title sits on the brand's line, and the same inline padding as the page
body. It stays at the top while the page scrolls (Page's sticky header area has
the page's background color).

`left` and `right` follow the reading direction: in RTL, `left` is on the right.
The `left` slot is rendered before the title (e.g. a back button). `right`
holds the page's own actions; `end`, the app's tools (search, notifications,
account), after them.

Below `tablet` it becomes two rows: the title row — the MainMenu's drawer
button, the title, the `end` tools — then the page's actions (and the center)
on a full-width row, small, on one line that scrolls sideways when it doesn't
fit. An empty actions row is hidden.

## Usage

```vue
<PageHeader title="Analytics" subtitle="Last 30 days">
  <template #left><BackButton /></template>
  <template #center><PeriodSwitch /></template>
  <template #right><ExportButton /></template>
  <template #end><SearchButton /><Notifications /></template>
</PageHeader>
```

```tsx
<PageHeader
  title="Analytics"
  subtitle="Last 30 days"
  left={<BackButton />}
  center={<PeriodSwitch />}
  right={<ExportButton />}
  end={<Notifications />}
/>
```

```html
<header class="page-header">
  <div class="heading">
    <div class="heading_left">
      …
      <div class="heading_text">
        <h1 class="heading_title">Analytics</h1>
        <p class="heading_subtitle">Last 30 days</p>
      </div>
    </div>
    <div class="heading_center">…</div>
    <div class="heading_right">…</div>
  </div>
  <div class="page-header_end">…</div>
</header>
```

## Elements

| Class               | Description                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| `.page-header`      | Block — `<header>`, holding a [Heading](./heading.md) (`.heading_*` elements)                       |
| `.page-header_menu` | Button opening the [MainMenu](./main-menu.md)'s drawer: shown only below `tablet`, after a MainMenu |
| `.page-header_end`  | The `end` tools: always on the title's row                                                          |

## Props

| Prop                       | Type     | Description                                         |
| -------------------------- | -------- | --------------------------------------------------- |
| `title`                    | `string` |                                                     |
| `subtitle`                 | `string` | Under the title                                     |
| `menu-label` / `menuLabel` | `string` | Default `Menu`: the drawer button's accessible name |

## Accessibility

The title is the page's `<h1>`. The menu button has `aria-expanded` and
`aria-controls` pointing to the MainMenu.

## Custom properties

| Variable                  | Default                                                               |
| ------------------------- | --------------------------------------------------------------------- |
| `--od-page-header-height` | the MainMenu header's height (`--od-main-menu-header-height`, `4rem`) |
| `--od-page-header-bg`     | `transparent`                                                         |
| `--od-page-header-shadow` | `none`                                                                |
