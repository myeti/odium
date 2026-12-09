# QuickMenu

"On this page": links to the page's headings, shown along a rail on the
inline-end side of the page (right in LTR, left in RTL). The section being read
is marked on the rail as you scroll. Clicking a link scrolls to its heading,
just below the sticky page header.

Place it in the [Page](./page.md)'s aside, which keeps it in view while the
page scrolls and hides it below the `desktop` breakpoint.

By default, it collects the `h2` and `h3` of the Page body, and collects them
again when the content changes (navigation, tabs, disclosures, loaded data).
Pass `items` to choose the entries yourself.

## Usage

```vue
<Page>
  <template #header><PageHeader title="Settings" /></template>
  …
  <template #aside><QuickMenu /></template>
</Page>

<!-- Other elements, shorter labels -->
<Panel id="billing" title="Billing and invoices" data-quick-menu-label="Billing">…</Panel>
<QuickMenu selector=".panel[data-quick-menu-label]" />

<!-- Explicit items -->
<QuickMenu
  :items="[
    { id: 'intro', label: 'Introduction' },
    { id: 'setup', label: 'Setup', level: 3 },
  ]"
/>
```

```tsx
<Page header={<PageHeader title="Settings" />} aside={<QuickMenu />}>…</Page>

<QuickMenu items={[{ id: 'intro', label: 'Introduction' }, { id: 'setup', label: 'Setup', level: 3 }]} onNavigate={(id) => …} />
```

```html
<nav class="quick-menu" aria-labelledby="qm-title">
  <div id="qm-title" class="quick-menu_title">On this page</div>
  <ul class="quick-menu_list">
    <li class="quick-menu_item">
      <a class="quick-menu_link active" href="#intro" aria-current="location">Introduction</a>
    </li>
    <li class="quick-menu_item" style="--od-quick-menu-depth: 1">
      <a class="quick-menu_link" href="#setup">Setup</a>
    </li>
  </ul>
</nav>
```

## Elements

| Class               | Description                                          |
| ------------------- | ---------------------------------------------------- |
| `.quick-menu`       | Block — `<nav>`; `hidden` while it has no items      |
| `.quick-menu_title` | Visible title, naming the landmark                   |
| `.quick-menu_list`  | `<ul>`, drawn as the rail                            |
| `.quick-menu_item`  | `<li>`; `--od-quick-menu-depth` set on deeper levels |
| `.quick-menu_link`  | `<a href="#id">`, indented by its depth              |

## Modifiers

| Class     | On                 | Description                                |
| --------- | ------------------ | ------------------------------------------ |
| `.active` | `.quick-menu_link` | The section being read, marked on the rail |

Where `anchor-scope` is supported, a single marker slides from link to link
(CSS anchor positioning); elsewhere, each link shows its own marker.

## Props

| Vue prop    | React prop   | Type                      | Description                                                                                                         |
| ----------- | ------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `items`     | `items`      | `{ id, label, level? }[]` | Explicit entries; disables collecting. `level` (default `2`) sets the indentation, relative to the smallest level   |
| `target`    | `target`     | `string \| HTMLElement`   | Where headings are collected (element or selector). Default: the body of the Page the menu is in, else the document |
| `selector`  | `selector`   | `string`                  | Default `h2, h3`: the collected elements                                                                            |
| `title`     | `title`      | `string`                  | Default `On this page`                                                                                              |
| `@navigate` | `onNavigate` | `(id: string) => void`    | After a link was clicked                                                                                            |

Collected elements:

- The label is the element's `data-quick-menu-label`, else its text; the level
  its `data-quick-menu-level`, else its heading level (`h1`–`h6`), else `2`.
- Hidden elements (closed disclosure, inactive tab…) are skipped.
- Elements without an id get one, from their label (`Billing` → `billing`,
  `billing-2`…).

## Behavior

- **Current section**: the last heading that went past the line just under the
  page header. At the end of the page, where the last headings can't reach that
  line, the last visible one.
- **Clicking**: scrolls smoothly (instantly with reduced motion) so the heading
  lands under the sticky `.page_header`, and keeps the clicked link current
  while scrolling. The URL isn't changed, so hash routers keep working;
  modified clicks (new tab, new window) are left to the browser.

## Accessibility

- A `<nav>` landmark named by its visible title, distinct from the main menu.
- The current link has `aria-current="location"`, and isn't shown with color
  alone: a marker on the rail (`Highlight` in forced colors).
- Clicking moves the focus to the heading (made focusable with
  `tabindex="-1"` when needed), so keyboard and screen reader users continue
  from the section, not from the menu.
- Real links (`href="#id"`): they can be copied or opened in a new tab.

## Custom properties

| Variable                 | Default                                           |
| ------------------------ | ------------------------------------------------- |
| `--od-quick-menu-width`  | `14rem`                                           |
| `--od-quick-menu-indent` | `var(--od-space-m)`, per level                    |
| `--od-quick-menu-color`  | `var(--od-color-primary)` (the marker)            |
| `--od-quick-menu-gap`    | `var(--od-space-xs)` (block padding of each link) |
