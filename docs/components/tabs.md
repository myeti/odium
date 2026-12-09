# Tabs

Switches between panels of content. A tab list — underlined by default, with
an indicator sliding to the active tab, or a segmented control with `pills` —
an optional `right` area for actions, and one panel per `Tab`. The tab list
scrolls horizontally when it overflows; it never wraps.

Each `Tab` declares a tab (its `title`, `icon`, `tag`) and holds its panel
(its content). Only the active panel's content is rendered, unless
`keepMounted`.

## Usage

```vue
<Tabs v-model="active" label="Project">
  <Tab name="overview" title="Overview" :icon="LayoutIcon">…</Tab>
  <Tab name="activity" title="Activity" tag="12">…</Tab>
  <Tab name="alerts" title="Alerts" disabled>…</Tab>
  <template #right>
    <Button small main plain>Invite</Button>
  </template>
</Tabs>

<Tabs pills stretch>
  <Tab name="day" title="Day">…</Tab>
  <Tab name="week" title="Week">…</Tab>
</Tabs>
```

```tsx
<Tabs value={active} onChange={setActive} label="Project" right={<Button small>Invite</Button>}>
  <Tab name="overview" title="Overview" icon={<LayoutIcon />}>
    …
  </Tab>
  <Tab name="activity" title="Activity" tag="12">
    …
  </Tab>
</Tabs>
```

```html
<div class="tabs">
  <div class="tabs_header">
    <div class="tabs_list" role="tablist" aria-label="Project">
      <button
        class="tabs_tab active"
        id="t1"
        type="button"
        role="tab"
        aria-selected="true"
        aria-controls="p1"
        tabindex="0"
      >
        <span class="tabs_icon"><svg aria-hidden="true">…</svg></span>
        <span class="tabs_label">Overview</span>
      </button>
      <button class="tabs_tab" id="t2" type="button" role="tab" aria-selected="false" aria-controls="p2" tabindex="-1">
        <span class="tabs_label">Activity</span>
        <span class="tabs_tag">12</span>
      </button>
      <span class="tabs_indicator" aria-hidden="true" style="left: 0px; width: 120px"></span>
    </div>
    <div class="tabs_right">…</div>
  </div>
  <div class="tabs_panel" id="p1" role="tabpanel" aria-labelledby="t1" tabindex="0">…</div>
  <div class="tabs_panel" id="p2" role="tabpanel" aria-labelledby="t2" tabindex="0" hidden></div>
</div>
```

## Elements

| Class             | Description                                                            |
| ----------------- | ---------------------------------------------------------------------- |
| `.tabs`           | Block                                                                  |
| `.tabs_header`    | The tab list and the `right` area; draws the underline                 |
| `.tabs_list`      | `role="tablist"`; scrolls horizontally on overflow                     |
| `.tabs_tab`       | `role="tab"` button; `.active` on the selected one                     |
| `.tabs_icon`      | Tab icon                                                               |
| `.tabs_label`     | Tab title (truncated)                                                  |
| `.tabs_tag`       | Badge after the title                                                  |
| `.tabs_indicator` | The underline (or the pill with `.pills`), positioned inline by script |
| `.tabs_right`     | Right slot, on the inline-end                                          |
| `.tabs_panel`     | `role="tabpanel"`, rendered by each `Tab`; `hidden` when inactive      |

`Tab` has no block of its own: it's the declarative part of Tabs and renders
a `.tabs_panel`.

## Modifiers

| Class      | Description                                              |
| ---------- | -------------------------------------------------------- |
| (none)     | Underlined tabs                                          |
| `.pills`   | Segmented control, like [ToggleInput](./toggle-input.md) |
| `.stretch` | Tabs share the full width                                |

## Props

### Tabs

| Vue prop / slot    | React prop                          | Type        | Description                                                |
| ------------------ | ----------------------------------- | ----------- | ---------------------------------------------------------- |
| `v-model`          | `value`, `defaultValue`, `onChange` | `string`    | The active tab's `name`; defaults to the first enabled tab |
| `label`            | `label`                             | `string`    | Accessible name of the tab list                            |
| `pills`, `stretch` | `pills`, `stretch`                  | `boolean`   | Modifiers                                                  |
| `keep-mounted`     | `keepMounted`                       | `boolean`   | Keeps inactive panels' content mounted (hidden)            |
| `right` slot       | `right`                             | `ReactNode` | Next to the tab list (actions…)                            |
| default slot       | `children`                          |             | The `Tab`s                                                 |

### Tab

| Prop                      | Type                                            | Description                               |
| ------------------------- | ----------------------------------------------- | ----------------------------------------- |
| `name`                    | `string`                                        | Identifies the tab (the value)            |
| `title`                   | `string`                                        | Tab text                                  |
| `icon`                    | Vue: `string \| Component` · React: `ReactNode` | A string is an image URL                  |
| `tag`                     | `string`                                        | Badge after the title (a count…)          |
| `disabled`                | `boolean`                                       | Not selectable, skipped by the arrow keys |
| default slot / `children` |                                                 | The panel's content                       |

Other attributes go to the panel.

## Accessibility

[ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), with
automatic activation.

| Key        | Action                                                                                       |
| ---------- | -------------------------------------------------------------------------------------------- |
| Tab        | Into the tab list (on the active tab), then into the panel                                   |
| → / ←      | Next / previous enabled tab, following the reading direction (reversed in RTL); wraps around |
| Home / End | First / last enabled tab                                                                     |

- Roving tabindex: only the active tab is in the tab sequence.
- Each tab has `aria-selected` and `aria-controls` (its panel); each panel has
  `aria-labelledby` (its tab) and `tabindex="0"`, so it's reachable even
  without focusable content. Inactive panels are empty and `hidden`, so
  `aria-controls` always points to an element.
- Give the tab list a name with `label` when the context doesn't.
- The active tab differs by its text color _and_ the indicator (not by color
  alone). The focus ring is drawn inside, as the list clips its overflow.
- The overflowing list has no visible scrollbar (it would sit on the
  underline): it scrolls with the keyboard (the focused tab scrolls into view),
  touch and trackpads.

## Custom properties

| Variable              | Default                                             |
| --------------------- | --------------------------------------------------- |
| `--od-tabs-color`     | `var(--od-color-primary)` — the indicator           |
| `--od-tabs-on`        | `var(--od-color-surface)` — text of the active pill |
| `--od-tabs-panel-gap` | `var(--od-space-m)` — space above the panels        |
