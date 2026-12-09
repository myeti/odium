# Pagination

Navigation between the pages of a list or table: first, previous, the page
numbers with ellipses for the gaps, next and last — all
[Buttons](./button.md). The number of items stays the same whatever the
current page, so the buttons don't move under the pointer.

## Usage

```vue
<Pagination v-model:page="page" :pages="20" />
<Pagination v-model:page="page" :pages="50" :siblings="2" :boundaries="2" small />
```

```tsx
<Pagination page={page} onPageChange={setPage} pages={20} />
```

```html
<nav class="pagination" aria-label="Pagination">
  <ul class="pagination_list">
    <li>
      <button class="button soft pagination_button" type="button" aria-label="First page" aria-disabled="true">
        <span class="button_icon"
          ><span class="pagination_chevron"><svg aria-hidden="true">…</svg></span></span
        >
      </button>
    </li>
    <li>…previous…</li>
    <li>
      <button class="button main plain pagination_button" type="button" aria-label="Page 1" aria-current="page">
        <span class="button_label">1</span>
      </button>
    </li>
    <li>
      <button class="button soft pagination_button" type="button" aria-label="Page 2">
        <span class="button_label">2</span>
      </button>
    </li>
    <li><span class="pagination_ellipsis">…</span></li>
    <li>…next, last…</li>
  </ul>
</nav>
```

The page list is computed by `utils/pagination.ts` (`paginationItems`),
shared by both implementations: `boundaries` pages at each end, `siblings`
around the current page, and an ellipsis for each gap of two pages or more
(a gap of one shows that page).

## Elements

| Class                  | Description                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `.pagination`          | Block — `<nav>`                                                                             |
| `.pagination_list`     | `<ul>`; wraps on narrow screens                                                             |
| `.pagination_button`   | On each [Button](./button.md): soft, the current page `main plain`; numbers at least square |
| `.pagination_chevron`  | Chevron icons, mirrored in right-to-left                                                    |
| `.pagination_ellipsis` | A gap in the pages                                                                          |

## Modifiers

| Class    | Description                       |
| -------- | --------------------------------- |
| `.small` | Small buttons (2rem), tighter gap |

## Props

| Vue prop                                                    | React prop                                              | Type                       | Description                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------- | -------------------------- | ---------------------------------------------------------------- |
| `v-model:page`                                              | `page`, `defaultPage`, `onPageChange`                   | `number`                   | Current page, from 1 (default 1)                                 |
| `pages`                                                     | `pages`                                                 | `number`                   | Total number of pages                                            |
| `siblings`                                                  | `siblings`                                              | `number`                   | Default `1`: pages on each side of the current one               |
| `boundaries`                                                | `boundaries`                                            | `number`                   | Default `1`: pages always shown at each end                      |
| `small`                                                     | `small`                                                 | `boolean`                  | Size                                                             |
| `label`                                                     | `label`                                                 | `string`                   | Default `Pagination`: the landmark's name                        |
| `first-label`, `previous-label`, `next-label`, `last-label` | `firstLabel`, `previousLabel`, `nextLabel`, `lastLabel` | `string`                   | Defaults `First page`, `Previous page`, `Next page`, `Last page` |
| `page-label`                                                | `pageLabel`                                             | `(page: number) => string` | Default ``(n) => `Page ${n}` ``                                  |

## Accessibility

- A `<nav>` landmark named "Pagination" around a list of native buttons.
- The current page has `aria-current="page"` and differs by its solid
  background (not by color alone).
- Every button has an accessible name (`aria-label`): "Page 3", "Next page"…
- Unavailable buttons (previous on the first page…) are `aria-disabled`
  rather than disabled, so the focus isn't lost when reaching the first or
  last page; they do nothing.
- The chevrons are decorative and mirrored in right-to-left.

## Custom properties

None of its own; the buttons follow [Button](./button.md)'s.
