# Badge

A status ("Paid") or a count (3, "99+"), as a pill. Tones as on
[Button](./button.md). Floating, it sits on the top end corner of its
positioned parent: an [Avatar](./avatar.md), a Popover or Dropdown trigger, a
Button.

For a category or keyword, removable, see [Tag](./tag.md).

## Usage

```vue
<Badge success dot label="Paid" />
<Badge danger plain :count="unread" hidden-text="unread messages" />
<Avatar name="Ada Lovelace"><Badge danger plain floating :count="2" /></Avatar>
```

```tsx
<Badge success dot label="Paid" />
<Badge danger plain count={unread} hiddenText="unread messages" />
```

```html
<span class="badge success dot">Paid</span>
<span class="badge danger plain">99+<span class="badge_hidden"> unread messages</span></span>
```

## Elements

| Class           | Description                        |
| --------------- | ---------------------------------- |
| `.badge`        | Block — `<span>`                   |
| `.badge_hidden` | Text for assistive technology only |

## Modifiers

| Class                                          | Description                                                 |
| ---------------------------------------------- | ----------------------------------------------------------- |
| `.main` `.danger` `.warn` `.success` `.invert` | Style (default: muted)                                      |
| `.outline` / `.plain`                          | Appearance: a border / solid (default: tint, no border)     |
| `.dot`                                         | A leading dot in the text color                             |
| `.floating`                                    | On the top end corner of the positioned parent, with a ring |

## Props

| Vue prop                     | React prop   | Type      | Description                                                    |
| ---------------------------- | ------------ | --------- | -------------------------------------------------------------- |
| `label`                      | `label`      | `string`  | The text (or the default slot / children)                      |
| `count`                      | `count`      | `number`  | Shown as `{max}+` beyond `max`                                 |
| `max`                        | `max`        | `number`  | Default `99`                                                   |
| `hidden-text`                | `hiddenText` | `string`  | Appended for screen readers ("3 unread")                       |
| `outline`, `dot`, `floating` | same         | `boolean` | Modifiers                                                      |
| tone props                   | tone props   | `boolean` | `main`, `danger`, `warn`, `success`, `invert`, `soft`, `plain` |

## Accessibility

- Text, not color alone: the label says the status; a count is completed with
  `hidden-text`.
- A floating count on an icon button: put it in the button's `aria-label`
  ("Notifications, 3 unread") and hide the badge (`aria-hidden="true"`).
- Counts use tabular figures: they don't shift as they change.

## Custom properties

| Variable          | Default                         |
| ----------------- | ------------------------------- |
| `--od-badge-ring` | `var(--od-color-bg)` (floating) |
