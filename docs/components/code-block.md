# CodeBlock

A block of code with an optional header (title, language), a copy button and
optional line numbers. The default slot can replace its rendering — e.g. with
syntax-highlighted markup — while `code` stays what is copied. Odium ships no
highlighter (dependency-free).

## Usage

```vue
<CodeBlock code="npm install @odium-ui/vue" />
<CodeBlock :code="source" title="styles/app.scss" language="scss" line-numbers />

<!-- highlighted by your own tool -->
<CodeBlock :code="source" language="vue"><span v-html="highlighted" /></CodeBlock>
```

```tsx
<CodeBlock code={source} title="styles/app.scss" language="scss" lineNumbers />
```

```html
<figure class="code-block lines">
  <figcaption class="code-block_header">
    <span class="code-block_title">styles/app.scss</span>
    <span class="code-block_language">scss</span>
    <button class="button soft small code-block_copy">…Copy</button>
  </figcaption>
  <pre class="code-block_pre"><code><span class="code-block_line">…</span></code></pre>
  <span class="code-block_status" role="status"></span>
</figure>
```

## Elements

| Class                  | Description                                                                                                                              |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `.code-block`          | Block — `<figure>`                                                                                                                       |
| `.code-block_header`   | Title, language, copy button                                                                                                             |
| `.code-block_title`    | File name or caption                                                                                                                     |
| `.code-block_language` | Language, small caps                                                                                                                     |
| `.code-block_copy`     | Copy button (in the corner without a header)                                                                                             |
| `.code-block_pre`      | `<pre>`, scrolls on both axes                                                                                                            |
| `.code-block_line`     | A line (with `line-numbers`)                                                                                                             |
| `.code-block_status`   | Visually hidden "Copied" announcement                                                                                                    |
| `.code-block_token`    | A highlighter's token, with `.comment`, `.string`, `.keyword`, `.element` (markup tags), `.attr` or `.number` (AA colors in both themes) |

## Modifiers

| Class    | Description  |
| -------- | ------------ |
| `.lines` | Line numbers |

## Props

| Vue                          | React                      | Type      | Default                |
| ---------------------------- | -------------------------- | --------- | ---------------------- |
| `code`                       | `code`                     | `string`  |                        |
| `title`, `language`          | same                       | `string`  |                        |
| `copy`                       | `copy`                     | `boolean` | `true`                 |
| `line-numbers`               | `lineNumbers`              | `boolean` | `false`                |
| `copy-label`, `copied-label` | `copyLabel`, `copiedLabel` | `string`  | `'Copy'`, `'Copied'`   |
| default slot                 | `children`                 |           | Replaces the rendering |

## Accessibility

Copying is announced through a status message; line numbers aren't
selectable or copied. Code is always left to right.

## Custom properties

| Variable                     | Default              |
| ---------------------------- | -------------------- |
| `--od-code-block-max-height` | `32rem`              |
| `--od-code-block-bg`         | `var(--od-color-bg)` |
