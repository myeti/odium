# Divider

CSS only: a horizontal rule between two parts of a page or a box — or, with a
text, the text between two rules ("or" between two ways to sign in, a date
in a feed). No component: a class on a native element.

## Usage

```html
<!-- A rule: a thematic break, read as a separator -->
<hr class="divider" />

<!-- A text between two rules: a paragraph, so it's read -->
<p class="divider">or</p>
```

The same markup in Vue and React (`className` in JSX).

## Elements

| Class      | Description                                                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------- |
| `.divider` | On an `<hr>` (empty): one rule. On an element with text: the text, as a small uppercase label, between two rules |

## Accessibility

An `<hr>` is a separator for assistive technologies. A text divider is a
plain paragraph: its text is read ("or"), the rules are decorative.

## Custom properties

| Variable             | Default                  |
| -------------------- | ------------------------ |
| `--od-divider-color` | `var(--od-color-border)` |
