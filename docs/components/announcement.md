# Announcement

An important message block (callout): an icon, a title, the message, actions
and an optional dismiss button. Compact: icon, text and actions on one row;
when the block is narrow (under `32rem`), the actions move under the text.
Being a size container, it takes its width from its parent, never from its
content: in a flex row, give it a `flex-basis` or a width.

## Usage

```vue
<Announcement title="Scheduled maintenance">
  The dashboard will be read-only on Sunday from 02:00 to 04:00 UTC.
</Announcement>

<Announcement v-if="visible" warn title="Quota almost reached" dismissible @dismiss="visible = false">
  You have used 92% of your monthly API calls.
  <template #actions>
    <Button small warn plain>Upgrade</Button>
  </template>
</Announcement>

<Announcement danger plain urgent title="Payment failed">Update your billing details.</Announcement>
```

```tsx
<Announcement
  warn
  title="Quota almost reached"
  dismissible
  onDismiss={hide}
  actions={
    <Button small warn plain>
      Upgrade
    </Button>
  }
>
  You have used 92% of your monthly API calls.
</Announcement>
```

```html
<div class="announcement warn" role="status">
  <span class="announcement_icon"><svg aria-hidden="true">…</svg></span>
  <div class="announcement_text">
    <p class="announcement_title">Quota almost reached</p>
    <div class="announcement_message">You have used 92% of your monthly API calls.</div>
  </div>
  <div class="announcement_actions">
    <button class="button warn plain small" type="button">…</button>
  </div>
  <button class="announcement_dismiss" type="button" aria-label="Dismiss"><svg aria-hidden="true">…</svg></button>
</div>
```

## Elements

| Class                   | Description                                                                  |
| ----------------------- | ---------------------------------------------------------------------------- |
| `.announcement`         | Block — `<div role="status">` (`role="alert"` when urgent); a size container |
| `.announcement_icon`    | Icon, centered on the first line                                             |
| `.announcement_text`    | Title + message                                                              |
| `.announcement_title`   | `<p>`, semibold                                                              |
| `.announcement_message` | Default slot                                                                 |
| `.announcement_actions` | Actions slot (small Buttons): inline-end, or under the text when narrow      |
| `.announcement_dismiss` | Dismiss `<button>` (close icon)                                              |

## Modifiers

Tones, as on [Button](./button.md) ([Tones](../conventions.md#tones)).

| Class      | Kind       | Description                                     |
| ---------- | ---------- | ----------------------------------------------- |
| (none)     | style      | Same as `.main`: information                    |
| `.main`    | style      | Accent color, info icon                         |
| `.success` | style      | Green, success icon                             |
| `.warn`    | style      | Orange, warning icon                            |
| `.danger`  | style      | Red, danger icon                                |
| `.invert`  | style      | The theme's text color, info icon               |
| (none)     | appearance | Border and icon in the color, tinted background |
| `.soft`    | appearance | Tinted background, no border                    |
| `.plain`   | appearance | Solid background, contrasting text              |

The text stays in the theme's text color in the default and `.soft`
appearances (only the border, tint and icon are colored).

## Props

| Vue                                           | React          | Type                                                     | Default                                                                               |
| --------------------------------------------- | -------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `title`                                       | `title`        | `string`                                                 |                                                                                       |
| default slot                                  | `children`     |                                                          | Message                                                                               |
| `actions` slot                                | `actions`      | `ReactNode`                                              |                                                                                       |
| `icon`                                        | `icon`         | Vue: `string \| Component \| false` · React: `ReactNode` | the tone's icon; `false` (React: `false` / `null`) hides it; a string is an image URL |
| `urgent`                                      | `urgent`       | `boolean`                                                | `role="alert"` instead of `status`                                                    |
| `dismissible`                                 | `dismissible`  | `boolean`                                                | Shows the dismiss button                                                              |
| `dismiss-label` / `dismissLabel`              | `dismissLabel` | `string`                                                 | `'Dismiss'`                                                                           |
| `@dismiss`                                    | `onDismiss`    | `() => void`                                             |                                                                                       |
| `main`, `success`, `warn`, `danger`, `invert` | same           | `boolean`                                                | Style                                                                                 |
| `soft`, `plain`                               | same           | `boolean`                                                | Appearance                                                                            |

Dismissing doesn't hide the announcement: remove it in the handler (`v-if`,
conditional rendering). Other attributes go to the root element (e.g. `role`
to override the live region).

## Accessibility

- `role="status"` (a polite live region) by default; `urgent` makes it
  `role="alert"` (assertive) — keep that for errors that need immediate
  attention. Live regions are only announced reliably when their content
  changes or when they're inserted: render the announcement when the event
  happens rather than toggling its visibility with CSS.
- The icon is decorative: the message and title carry the meaning, and the
  tone is never the only cue (icon shape + text).
- The dismiss button is a native `<button>` named by `dismissLabel`, `2rem`
  square, with a visible focus ring (in the text color on `.plain`). After a
  dismissal, move focus somewhere sensible if it was on the button.
- Colors meet AA in every tone and appearance, in both themes (the text is the
  theme's text color on the tints).

## Custom properties

| Variable                    | Default                                  |
| --------------------------- | ---------------------------------------- |
| `--od-announcement-padding` | `var(--od-space-s) var(--od-space-m)`    |
| `--od-tone`, `--od-tone-on` | set by the style modifiers, on the block |
