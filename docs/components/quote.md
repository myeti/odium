# Quote

A quotation with a tone accent on the inline-start and an optional caption
(author, source). Tones as on [Button](./button.md) (main by default); `soft`
adds a tinted background.

## Usage

```vue
<Quote author="Dieter Rams" source="Ten principles for good design">
  Good design is as little design as possible.
</Quote>
```

```tsx
<Quote author="Dieter Rams" source="Ten principles for good design">
  Good design is as little design as possible.
</Quote>
```

```html
<figure class="quote">
  <blockquote class="quote_text">Good design is as little design as possible.</blockquote>
  <figcaption class="quote_caption">
    <span class="quote_author">Dieter Rams</span>, <cite class="quote_source">Ten principles for good design</cite>
  </figcaption>
</figure>
```

## Elements

| Class            | Description                     |
| ---------------- | ------------------------------- |
| `.quote`         | Block — `<figure>`              |
| `.quote_text`    | `<blockquote>`                  |
| `.quote_caption` | `<figcaption>`, starts with "—" |
| `.quote_author`  | Author                          |
| `.quote_source`  | `<cite>`: the work quoted       |

## Props

| Prop     | Type     | Description                      |
| -------- | -------- | -------------------------------- |
| `author` | `string` |                                  |
| `source` | `string` | The work's title                 |
| `cite`   | `string` | Source URL (`<blockquote cite>`) |

Plus the tone props. Default slot / `children`: the quoted text.

## Accessibility

Native `<figure>` / `<blockquote>` / `<figcaption>` / `<cite>` semantics.
