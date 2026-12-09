# Loader

A spinner, for three contexts:

- **inline** — in text or a [Button](./button.md) (`size="small"`), in the
  current text color;
- **component** — `block`: covers its positioned parent (e.g. a
  [Panel](./panel.md)) with a translucent overlay, the spinner centered;
- **page** — `page`: the same over the whole viewport (`position: fixed`).

Pure CSS animation. Under `prefers-reduced-motion: reduce`, the rotation
becomes a slow pulse.

## Usage

```vue
<Loader size="small" />
<Loader label="Fetching data…" />

<!-- A Button in a loading state: composition, no Button prop -->
<Button main plain><Loader size="small" /> Saving…</Button>

<Panel title="Revenue" :aria-busy="loading || undefined">
  <RevenueChart />
  <Loader v-if="loading" block label="Loading revenue…" />
</Panel>

<Loader v-if="booting" page size="large" label="Preparing your workspace…" />
```

```tsx
<Loader size="small" />
<Panel title="Revenue">
  <RevenueChart />
  {loading && <Loader block label="Loading revenue…" />}
</Panel>
```

```html
<span class="loader block" role="status" aria-label="Loading revenue…">
  <span class="loader_spinner" aria-hidden="true"></span>
  <span class="loader_label">Loading revenue…</span>
</span>
```

## Elements

| Class             | Description                                               |
| ----------------- | --------------------------------------------------------- |
| `.loader`         | Block — `<span role="status">`                            |
| `.loader_spinner` | The ring (decorative)                                     |
| `.loader_label`   | Visible label, next to the spinner (under it on overlays) |

## Modifiers

| Class    | Kind    | Description                                                        |
| -------- | ------- | ------------------------------------------------------------------ |
| `.small` | size    | `1rem` — for text and Buttons                                      |
| (none)   | size    | `1.5rem`                                                           |
| `.large` | size    | `2.5rem` — for pages                                               |
| `.block` | context | Absolute overlay over its positioned parent; primary spinner       |
| `.page`  | context | Fixed overlay over the viewport (`z-index: 1000`); primary spinner |

`.block` needs a positioned parent (`position: relative`…). A
[Panel](./panel.md) is made positioned when a block Loader is in its body, and
the overlay then covers the whole panel (header included). Overlays fade in.

## Props

| Vue                              | React          | Type                             | Default                                            |
| -------------------------------- | -------------- | -------------------------------- | -------------------------------------------------- |
| `label`                          | `label`        | `string`                         | Visible text, and the accessible name              |
| `loading-label` / `loadingLabel` | `loadingLabel` | `string`                         | `'Loading…'` — the accessible name without `label` |
| `size`                           | `size`         | `'small' \| 'medium' \| 'large'` | `'medium'`                                         |
| `block`                          | `block`        | `boolean`                        |                                                    |
| `page`                           | `page`         | `boolean`                        |                                                    |

## Accessibility

- `role="status"` named by `aria-label` (`label`, or `loadingLabel`); the ring
  is `aria-hidden`. Render the Loader when loading starts (`v-if`) so it's
  announced, and remove it when done.
- Mark the loading region `aria-busy="true"` (e.g. the Panel) while a `block`
  Loader covers it. The overlay doesn't block keyboard focus: disable or
  `inert` the covered content if interacting with it would be a problem.
- In a Button, the Loader's name joins the button's: `Loading… Saving…`. Give
  it a `loading-label` that reads well with the text, or use the text as its
  `label` (`<Loader size="small" label="Saving…" />`).
- `prefers-reduced-motion: reduce`: a slow opacity pulse instead of the
  rotation (the duration tokens can't stop an infinite animation).

## Custom properties

| Variable              | Default                                                |
| --------------------- | ------------------------------------------------------ |
| `--od-loader-color`   | `currentColor`; `var(--od-color-primary)` on overlays  |
| `--od-loader-size`    | `1.5rem`; `1rem` with `.small`, `2.5rem` with `.large` |
| `--od-loader-overlay` | the surface (`.block`) or bg (`.page`) color at 70%    |
| `--od-loader-z`       | `1000` (`.page`)                                       |
