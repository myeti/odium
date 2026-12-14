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

## Layouts

| Vue / React `layout` | Class     | For                                                                                                                                        |
| -------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `default`            | —         | A scrolling page: dashboards, settings                                                                                                     |
| `paper`              | `.paper`  | Reading: a centered column (`--od-page-paper-width`, 52rem), the footer lined up on it, the header full width; an aside sits in the margin |
| `screen`             | `.screen` | Apps: the page is the viewport (100dvh) and never scrolls — editors, canvases, inboxes, consoles                                           |
| `auth`               | `.auth`   | Before the app: the content centered in the viewport, without a MainMenu — an [AuthBox](./auth-box.md), an error page                      |

In a `screen` page, the body is a column its content **fills**, and what's
too long **scrolls inside**:

| Helper                              | Does                                                                |
| ----------------------------------- | ------------------------------------------------------------------- |
| `fill` on a [Grid](./grid.md)       | Takes the remaining height; its rows share it                       |
| `fill` on a [Panel](./panel.md)     | Takes the remaining height; its body becomes a column too           |
| `scroll` on a Panel                 | The body scrolls; the header and the footer stay                    |
| `fill` on a [Table](./table.md)     | Takes the remaining height and scrolls inside it, its header sticky |
| `.stack.fill` ([Stack](./stack.md)) | Takes the remaining height                                          |

```vue
<!-- A list beside its content: each pane scrolls on its own -->
<Page layout="screen">
  <Grid :cols="12" fill>
    <GridItem :span-cols="4"><Panel title="Items" scroll><List>…</List></Panel></GridItem>
    <GridItem :span-cols="8"><Panel title="Item" scroll>…</Panel></GridItem>
  </Grid>
</Page>

<!-- A data screen: filters on top, the table scrolls, the pagination stays -->
<Page layout="screen">
  <Panel fill>
    <Toolbar>…</Toolbar>
    <Table fill … />
    <template #footer><Pagination … /></template>
  </Panel>
</Page>
```

Below `tablet`, where panes side by side don't fit, a `screen` page is a
scrolling page again: panes stack and grow with their content.

An `auth` page centers its content in the viewport, under a faint glow of the
accent; the footer (legal links, a version) stays at the bottom, and a taller
content scrolls with the page. Render it instead of the app's shell — no
MainMenu, no PageHeader:

```vue
<Page layout="auth">
  <AuthBox title="Sign in">
    <form class="form" @submit.prevent="signIn">…</form>
  </AuthBox>
  <template #footer>© 2026 Acme · Privacy · Terms</template>
</Page>
```

## Elements

| Class           | Description                                                                                                                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.page`         | Block; `.paper`, `.screen` or `.auth` for the layouts                                                                                                                                                                  |
| `.page_header`  | Header slot, sticky from `tablet` up (on phones it scrolls away), with the page padding below it. Transparent at rest; once the page scrolls, covered by the page's background with a shadow below (`--od-shadow-bar`) |
| `.page_content` | With an aside: the row holding the body and the aside                                                                                                                                                                  |
| `.page_body`    | Body slot — `<main>`                                                                                                                                                                                                   |
| `.page_aside`   | Aside slot — `<aside>`, sticky, hidden below `desktop`                                                                                                                                                                 |
| `.page_footer`  | Footer slot — `<footer>`: centered text, its rule inset like the content                                                                                                                                               |

## Accessibility

The body is the page's `main` landmark: use one Page per document. The aside
is a `complementary` landmark.

## Custom properties

| Variable                  | Default                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `--od-page-padding`       | `var(--od-space-l)`                                                                               |
| `--od-page-sticky-offset` | where the aside and sticky GridItems stick, under the header; default: the height of a PageHeader |
| `--od-page-paper-width`   | `.paper`: the column's width; default: `52rem`                                                    |
