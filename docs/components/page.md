# Page

The main content area, with header, body, aside and footer slots. Offset
automatically by a preceding [MainMenu](./main-menu.md) sibling.

The aside is a side column on the inline-end side (right in LTR, left in
RTL), sticky under the header — typically a [QuickMenu](./quick-menu.md). It
is shown from the `desktop` breakpoint up.

## Usage

```vue
<Page>
  <template #header><PageHeader title="Dashboard" /></template>
  …
  <template #aside><QuickMenu /></template>
  <template #footer>© Acme</template>
</Page>
```

```tsx
<Page header={<PageHeader title="Dashboard" />} aside={<QuickMenu />} footer="© Acme">
  …
</Page>
```

```html
<div class="page">
  <div class="page_header">…</div>
  <main class="page_body">…</main>
  <footer class="page_footer">…</footer>
</div>

<!-- With an aside -->
<div class="page">
  <div class="page_header">…</div>
  <div class="page_content">
    <main class="page_body">…</main>
    <aside class="page_aside">…</aside>
  </div>
</div>
```

## Elements

| Class           | Description                                                                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.page`         | Block                                                                                                                                               |
| `.page_header`  | Header slot, sticky from `tablet` up (on phones it scrolls away), with the page padding below it (scrolled content disappears away from the header) |
| `.page_content` | With an aside: the row holding the body and the aside                                                                                               |
| `.page_body`    | Body slot — `<main>`                                                                                                                                |
| `.page_aside`   | Aside slot — `<aside>`, sticky, hidden below `desktop`                                                                                              |
| `.page_footer`  | Footer slot — `<footer>`: centered text, its rule inset like the content                                                                            |

## Accessibility

The body is the page's `main` landmark: use one Page per document. The aside
is a `complementary` landmark.

## Custom properties

| Variable                  | Default                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `--od-page-padding`       | `var(--od-space-l)`                                                                               |
| `--od-page-sticky-offset` | where the aside and sticky GridItems stick, under the header; default: the height of a PageHeader |
