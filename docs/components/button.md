# Button

A `<button>` — or a link with `to` — with a style (color), an appearance and
optional icons. Same height as the form controls, so they line up.

## Usage

```vue
<Button main plain :icon-left="PlusIcon">New report</Button>
<Button danger soft>Delete</Button>
<Button invert round>Round</Button>
<Button aria-label="Settings" :icon-left="SettingsIcon" />
<Button to="/reports" :icon-right="ArrowIcon">Reports</Button>
<Button type="submit" main plain>Save</Button>
```

```tsx
<Button main plain iconLeft={<PlusIcon />}>New report</Button>
<Button to="/reports" linkAs={Link}>Reports</Button>
```

```html
<button class="button main plain" type="button">
  <span class="button_icon"><svg aria-hidden="true">…</svg></span>
  <span class="button_label">New report</span>
</button>
```

## Elements

| Class           | Description                 |
| --------------- | --------------------------- |
| `.button`       | Block — `<button>` or `<a>` |
| `.button_icon`  | Left / right icon           |
| `.button_label` | Text                        |

## Modifiers

Combine one style, one appearance, and the corner and size modifiers.

| Class      | Kind       | Description                                                                                                                  |
| ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------- |
| (none)     | style      | Neutral grey                                                                                                                 |
| `.main`    | style      | Accent (primary) color                                                                                                       |
| `.danger`  | style      | Red                                                                                                                          |
| `.warn`    | style      | Orange                                                                                                                       |
| `.success` | style      | Green                                                                                                                        |
| `.invert`  | style      | The theme's text color: white in the dark theme, black in the light one                                                      |
| (none)     | appearance | Border and text in the color, tinted background                                                                              |
| `.soft`    | appearance | Tinted background, text in the color, no border                                                                              |
| `.plain`   | appearance | Solid color background, light / dark text, no border                                                                         |
| `.round`   | corners    | Fully rounded ends (a circle when icon only)                                                                                 |
| `.small`   | size       | 2rem high, smaller text, padding and icons — also inherited from a small container (Toolbar); see [Sizes](../forms.md#sizes) |

A single icon without text makes a 1:1 button — a square, or a circle with
`.round` — whatever sets its height; an empty label counts as no text. It isn't
stretched by flex or grid containers.

## Props

| Prop                                                 | Type                                             | Description                                               |
| ---------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------- |
| `main`, `danger`, `warn`, `success`, `invert`        | `boolean`                                        | Style                                                     |
| `soft`, `plain`                                      | `boolean`                                        | Appearance                                                |
| `round`                                              | `boolean`                                        | Corners                                                   |
| `small`                                              | `boolean`                                        | Size                                                      |
| `icon-left` / `iconLeft`, `icon-right` / `iconRight` | Vue: `string \| Component` · React: `ReactNode`  | A string is an image URL                                  |
| `to`                                                 | Vue: `string \| RouteLocation` · React: `string` | Renders a link                                            |
| `disabled`                                           | `boolean`                                        | A disabled link renders as a disabled button              |
| React: `linkAs`                                      | `ElementType`                                    | Router link (defaults to MainMenu's `linkAs`, then `<a>`) |

Vue also has `left` / `right` slots for the icons. Other attributes (`type`,
`aria-*`, `@click`…) go to the element; the default `type` is `button`.

## Accessibility

- A native `<button>` (`type="button"` by default, so it never submits a form
  by accident), or a link for navigation.
- Icon-only buttons need an `aria-label`; icons are decorative.
- Every style meets WCAG AA contrast in every appearance, in both themes —
  including hover and active tints.
- Visible `:focus-visible` ring; targets are 2.5rem high (2rem with `.small`).

## Custom properties

Tones are shared with other components — see [Tones](../conventions.md#tones).
Set them on the button itself (the style modifiers set them):

| Variable             | Default                                                    |
| -------------------- | ---------------------------------------------------------- |
| `--od-tone`          | per style (`--od-color-text-muted`, `--od-color-primary`…) |
| `--od-tone-on`       | `var(--od-color-surface)` — text on `.plain`               |
| `--od-button-height` | the control height (`2.5rem`; `2rem` small)                |
