# Code

Inline code: monospaced, on a subtle tint. Long values wrap; it always reads
left to right, even in RTL text.

Not a component: Odium styles the native `<code>` element, wherever it is —
nothing to import or add.

## Usage

```html
<p>Load the styles with <code>@use '@odium-ui/sass';</code>.</p>
```

The same markup in Vue and React templates.

## Elements

| Selector | Description                    |
| -------- | ------------------------------ |
| `code`   | Any `<code>` outside a `<pre>` |

- `<code>` inside `<pre>` (blocks of code) is left alone: see
  [CodeBlock](./code-block.md).
- The rule has zero specificity (`:where()`): any class of yours overrides it.
