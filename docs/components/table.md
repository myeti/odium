# Table

A data table on a native `<table>`: columns described as data, sortable
headers, row selection, sticky header, striped / compact rows, empty and
loading states, and custom cells. It scrolls horizontally on narrow screens.
No outer border: it's meant to sit in a [Panel](./panel.md). No pagination
inside — combine it with Pagination.

## Usage

```vue
<script setup lang="ts">
const columns: TableColumn<Invoice>[] = [
  { key: 'id', label: 'Invoice', sortable: true, format: (v) => `#${v}` },
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'amount', label: 'Amount', numeric: true, sortable: true, format: (v) => money.format(v) },
]
const sort = ref<TableSort | null>({ key: 'id', direction: 'desc' })
const selected = ref<number[]>([])
</script>

<Table
  v-model:sort="sort"
  v-model:selected="selected"
  :columns="columns"
  :rows="invoices"
  caption="Invoices"
  hide-caption
  selectable
  sticky
>
  <template #cell-customer="{ row, value }">
    <strong>{{ value }}</strong> {{ row.email }}
  </template>
  <template #empty>No invoices yet.</template>
</Table>
```

```tsx
<Table
  columns={[...columns, { key: 'customer', label: 'Customer', render: (row) => <strong>{row.customer}</strong> }]}
  rows={invoices}
  sort={sort}
  onSortChange={setSort}
  selectable
  selected={selected}
  onSelectedChange={setSelected}
  renderCell={(key, row, value) => (key === 'status' ? <Status value={value} /> : undefined)}
/>
```

```html
<div class="table sticky">
  <!-- role, tabindex and the name only when the area actually scrolls -->
  <div class="table_scroll" role="region" tabindex="0" aria-labelledby="t-caption">
    <table class="table_table">
      <caption id="t-caption" class="table_caption hidden">
        Invoices
      </caption>
      <thead>
        <tr>
          <th class="table_header check" scope="col">
            <input class="table_checkbox" type="checkbox" aria-label="Select all rows" />
          </th>
          <th class="table_header" scope="col" aria-sort="descending">
            <button class="table_sort" type="button">
              Invoice <span class="table_sort-icon"><svg aria-hidden="true">…</svg></span>
            </button>
          </th>
          <th class="table_header numeric" scope="col">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr class="table_row selected">
          <td class="table_cell check">
            <input class="table_checkbox" type="checkbox" aria-label="Select #1042" checked />
          </td>
          <td class="table_cell">#1042</td>
          <td class="table_cell numeric">$1,280.00</td>
        </tr>
      </tbody>
    </table>
  </div>
  <span class="table_status" role="status"></span>
</div>
```

## Elements

| Class              | Description                                                  |
| ------------------ | ------------------------------------------------------------ |
| `.table`           | Block — `<div>`, positions the loading overlay               |
| `.table_scroll`    | Scroll area; a focusable `region` when its content overflows |
| `.table_table`     | The `<table>`; tabular digits everywhere                     |
| `.table_caption`   | `<caption>`                                                  |
| `.table_header`    | Header cell `<th scope="col">`                               |
| `.table_sort`      | Sort button filling a sortable header                        |
| `.table_sort-icon` | ↕ (unsorted), ↑ or ↓                                         |
| `.table_row`       | Body row `<tr>`                                              |
| `.table_cell`      | Body cell `<td>`                                             |
| `.table_checkbox`  | Selection checkbox (CheckboxInput's look)                    |
| `.table_empty`     | Cell of the empty row, spanning all columns                  |
| `.table_overlay`   | Spinner over the table while loading                         |
| `.table_status`    | Visually hidden live region announcing the loading state     |

## Modifiers

| Class                       | Applies to                     | Description                                                                                                                         |
| --------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `.striped`                  | `.table`                       | Every other row tinted                                                                                                              |
| `.compact`                  | `.table`                       | Smaller cell padding                                                                                                                |
| `.sticky`                   | `.table`                       | The scroll area gets a max height (`--od-table-max-height`) and the header sticks to its top                                        |
| `.fill`                     | `.table`                       | Takes the remaining height of a column (a filled Panel, a `screen` [Page](./page.md#layouts)), scrolls inside it, the header sticky |
| `.loading`                  | `.table`                       | Table dimmed, under the overlay                                                                                                     |
| `.start`, `.center`, `.end` | `.table_header`, `.table_cell` | Alignment (logical)                                                                                                                 |
| `.numeric`                  | `.table_header`, `.table_cell` | Aligned to the end unless `.start` / `.center`                                                                                      |
| `.check`                    | `.table_header`, `.table_cell` | Checkbox column, as narrow as possible                                                                                              |
| `.selected`                 | `.table_row`                   | Selected row                                                                                                                        |
| `.hidden`                   | `.table_caption`               | Visually hidden caption                                                                                                             |

## Props

| Vue                                               | React                                                        | Type                                                                                | Default             | Description                                                                      |
| ------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------- | -------------------------------------------------------------------------------- |
| `columns`                                         | `columns`                                                    | `TableColumn<T>[]`                                                                  |                     | Required, see below                                                              |
| `rows`                                            | `rows`                                                       | `T[]`                                                                               |                     | Required                                                                         |
| `row-key`                                         | `rowKey`                                                     | `string \| (row) => K`                                                              | `'id'`              | Unique key of a row (Vue `key`, selection)                                       |
| `caption`                                         | `caption`                                                    | `string`                                                                            |                     | `<caption>`; also names the scroll region                                        |
| `hide-caption`                                    | `hideCaption`                                                | `boolean`                                                                           | `false`             | For assistive technology only                                                    |
| `v-model:sort`                                    | `sort` / `defaultSort` / `onSortChange`                      | `{ key, direction: 'asc' \| 'desc' } \| null`                                       | `null`              | Header clicks cycle ascending → descending → unsorted                            |
| `manual-sort`                                     | `manualSort`                                                 | `boolean`                                                                           | `false`             | Rows are already sorted (server side): the table doesn't sort them               |
| `selectable`                                      | `selectable`                                                 | `boolean`                                                                           | `false`             | Adds the checkbox column                                                         |
| `v-model:selected`                                | `selected` / `defaultSelected` / `onSelectedChange`          | `K[]`                                                                               | `[]`                | Keys of the selected rows. Select-all only adds / removes the current rows' keys |
| `striped`, `compact`, `sticky`, `fill`, `loading` | same                                                         | `boolean`                                                                           | `false`             | Modifiers                                                                        |
| slot `cell-<key>`                                 | column `render(row, value)` or `renderCell(key, row, value)` | Vue: scoped slot `{ row, value }` · React: `ReactNode` (`undefined` → default text) |                     | Custom cell                                                                      |
| slot `empty`                                      | `empty`                                                      | Vue: slot · React: `ReactNode`                                                      |                     | Replaces `emptyLabel`                                                            |
| `empty-label`                                     | `emptyLabel`                                                 | `string`                                                                            | `'No data'`         |                                                                                  |
| `loading-label`                                   | `loadingLabel`                                               | `string`                                                                            | `'Loading…'`        | Announced while loading                                                          |
| `select-all-label`                                | `selectAllLabel`                                             | `string`                                                                            | `'Select all rows'` |                                                                                  |
| `select-row-label`                                | `selectRowLabel`                                             | `string`                                                                            | `'Select'`          | Row checkbox: this + the first column's text ("Select #1042")                    |
| `scroll-label`                                    | `scrollLabel`                                                | `string`                                                                            | `'Table'`           | Name of the scroll region without a caption                                      |

`TableColumn<T>`:

| Key        | Type                               | Description                                         |
| ---------- | ---------------------------------- | --------------------------------------------------- |
| `key`      | `string`                           | Required. Property of the row                       |
| `label`    | `string`                           | Required. Header text                               |
| `align`    | `'start' \| 'end' \| 'center'`     | Alignment of the header and cells                   |
| `numeric`  | `boolean`                          | Aligned to the end (unless `align`)                 |
| `sortable` | `boolean`                          | Sort button in the header                           |
| `width`    | `string`                           | Any CSS length (`'8rem'`, `'20%'`)                  |
| `format`   | `(value, row) => string`           | Cell text (default: `String(value)`, `''` for null) |
| `render`   | React: `(row, value) => ReactNode` | Custom cell                                         |

Sorting compares the raw values: numbers, dates and booleans by value, text
with a natural, case-insensitive order ("item 2" < "item 10"). Empty values
(`null`, `undefined`, `''`) always come last. React's root `<div>` takes any
other attribute.

## Accessibility

- A native `<table>` with `<th scope="col">` headers and an optional
  `<caption>` (keep it, visually hidden, when the context doesn't say what the
  table is).
- Sortable headers contain a `<button>`; the sorted column has `aria-sort`
  (`ascending` / `descending`), the arrow icons are decorative.
- Checkboxes are native, named "Select all rows" and "Select" + the row's first
  cell. The select-all checkbox is `indeterminate` when some rows are selected.
  Selected rows are tinted, the checkbox being the non-color cue.
- When the content overflows (narrow screens, `sticky`), the scroll area
  becomes a focusable `role="region"` named by the caption (or
  `scrollLabel`), so keyboard users can scroll it with the arrow keys; it
  isn't a tab stop otherwise.
- While loading, the table has `aria-busy="true"` and a polite live region
  announces `loadingLabel`; the overlay blocks the pointer.
- Digits are tabular, so numeric columns line up.

## Custom properties

| Variable                  | Default                                                                                         |
| ------------------------- | ----------------------------------------------------------------------------------------------- |
| `--od-table-header-bg`    | `transparent`; a sticky header covers the rows scrolled under it with `var(--od-color-surface)` |
| `--od-table-max-height`   | `30rem` (`.sticky` only)                                                                        |
| `--od-table-cell-padding` | `var(--od-space-s) var(--od-space-m)`; `var(--od-space-xs) var(--od-space-s)` with `.compact`   |
