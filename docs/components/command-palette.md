# CommandPalette

A ⌘K command menu: a search box over a list of commands — pages to go to,
actions to run — filtered and ranked as you type, grouped under their
group's label. Built on the native `<dialog>` opened with `showModal()`, like
[Modal](./modal.md): it sits in the top layer, the rest of the page is inert
and Escape closes it.

⌘K on Apple platforms, Ctrl+K elsewhere, toggles it from anywhere on the page
(the `hotkey` prop). Horizontally centered near the top of the viewport; the
whole width but a small margin on mobile.

## Usage

```vue
<script setup lang="ts">
import { LayoutDashboard, UserPlus } from '@lucide/vue'
import { CommandPalette, type CommandItem } from '@odium-ui/vue/command-palette'

const items: CommandItem[] = [
  { id: 'overview', label: 'Overview', group: 'Pages', icon: LayoutDashboard, to: '/overview' },
  { id: 'new', label: 'New customer', group: 'Actions', icon: UserPlus, shortcut: ['⌘', 'N'], action: create },
]
</script>

<template>
  <Button @click="open = true">Search commands</Button>
  <CommandPalette v-model:open="open" :items="items" @select="log" />
</template>
```

```tsx
const navigate = useNavigate() // react-router

<CommandPalette
  items={[
    { id: 'overview', label: 'Overview', group: 'Pages', icon: <LayoutDashboard />, to: '/overview' },
    { id: 'new', label: 'New customer', group: 'Actions', icon: <UserPlus />, shortcut: ['⌘', 'N'], action: create },
  ]}
  navigate={navigate}
  onSelect={log}
/>
```

```html
<dialog class="command-palette" aria-label="Command palette">
  <div class="command-palette_search">
    <span class="command-palette_search-icon"><svg aria-hidden="true">…</svg></span>
    <input
      class="command-palette_input"
      type="text"
      role="combobox"
      aria-expanded="true"
      aria-autocomplete="list"
      aria-controls="list"
      aria-activedescendant="list-0"
      aria-label="Command palette"
      placeholder="Search commands…"
      autocomplete="off"
      spellcheck="false"
    />
  </div>
  <div class="command-palette_list" id="list" role="listbox" aria-label="Command palette">
    <div class="command-palette_group" role="group" aria-labelledby="group-0">
      <div class="command-palette_group-label" id="group-0" role="presentation">Pages</div>
      <div class="command-palette_option active" id="list-0" role="option" aria-selected="true">
        <span class="command-palette_icon"><svg aria-hidden="true">…</svg></span>
        <span class="command-palette_text">
          <span class="command-palette_label">Overview</span>
        </span>
      </div>
    </div>
    <div class="command-palette_group" role="group" aria-labelledby="group-1">
      <div class="command-palette_group-label" id="group-1" role="presentation">Actions</div>
      <div class="command-palette_option" id="list-1" role="option" aria-selected="false" aria-keyshortcuts="Meta+N">
        <span class="command-palette_icon"><svg aria-hidden="true">…</svg></span>
        <span class="command-palette_text">
          <span class="command-palette_label">New customer</span>
          <span class="command-palette_description">Create a customer record</span>
        </span>
        <span class="command-palette_shortcut" aria-hidden="true">
          <kbd class="command-palette_key">⌘</kbd><kbd class="command-palette_key">N</kbd>
        </span>
      </div>
    </div>
  </div>
  <p class="command-palette_empty" role="status"></p>
  <footer class="command-palette_footer" aria-hidden="true">
    <span class="command-palette_hint"
      ><kbd class="command-palette_key">↑</kbd><kbd class="command-palette_key">↓</kbd>to navigate</span
    >
    <span class="command-palette_hint"><kbd class="command-palette_key">↵</kbd>to select</span>
    <span class="command-palette_hint"><kbd class="command-palette_key">Esc</kbd>to close</span>
  </footer>
</dialog>
```

With plain HTML, open it with `dialog.showModal()`, filter the options and
move `.active` / `aria-selected` / `aria-activedescendant` yourself.
Ungrouped commands are in a `.command-palette_group` with
`role="presentation"` and no label.

## Elements

| Class                          | Description                                                           |
| ------------------------------ | --------------------------------------------------------------------- |
| `.command-palette`             | Block — `<dialog>`                                                    |
| `.command-palette_search`      | Search row, separated from the list by a rule                         |
| `.command-palette_search-icon` | Search icon, decorative                                               |
| `.command-palette_input`       | The search `<input>` (`role="combobox"`)                              |
| `.command-palette_list`        | `role="listbox"`; scrolls past `--od-command-palette-max-height`      |
| `.command-palette_group`       | A group of options (`role="group"`, or `presentation` when ungrouped) |
| `.command-palette_group-label` | The group's label (uppercase caption, like NavGroup's)                |
| `.command-palette_option`      | A command (`role="option"`)                                           |
| `.command-palette_icon`        | Option icon; options without one line up with the others              |
| `.command-palette_text`        | Label and description, stacked                                        |
| `.command-palette_label`       | Option label (truncated)                                              |
| `.command-palette_description` | Secondary text, muted and smaller (truncated)                         |
| `.command-palette_shortcut`    | The option's shortcut keys, on the inline-end                         |
| `.command-palette_key`         | A key: `<kbd>`, in shortcuts and footer hints                         |
| `.command-palette_empty`       | Empty message, a live region (hidden while empty)                     |
| `.command-palette_footer`      | Keyboard hints; hidden on touch-only devices                          |
| `.command-palette_hint`        | A hint: keys then text                                                |

## Modifiers

| Class                              | Description                                                   |
| ---------------------------------- | ------------------------------------------------------------- |
| `.command-palette_option.active`   | The option Enter runs: tinted, with a bar on the inline-start |
| `.command-palette_option.disabled` | Dimmed, skipped by the arrow keys, can't be run               |

## Props

| Vue              | React                                   | Type                          | Default              | Description                                                                                                                    |
| ---------------- | --------------------------------------- | ----------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `v-model:open`   | `open` / `defaultOpen` / `onOpenChange` | `boolean`                     | `false`              | Shown state                                                                                                                    |
| `items`          | `items`                                 | `CommandItem[]`               |                      | The commands (see below)                                                                                                       |
| `placeholder`    | `placeholder`                           | `string`                      | `'Search commands…'` |                                                                                                                                |
| `label`          | `label`                                 | `string`                      | `'Command palette'`  | Accessible name of the dialog, the input and the list                                                                          |
| `empty-label`    | `emptyLabel`                            | `string`                      | `'No results'`       | Shown when nothing matches                                                                                                     |
| `hotkey`         | `hotkey`                                | `string \| false`             | `'k'`                | ⌘ + key on Apple platforms, Ctrl + key elsewhere, toggles the palette (listened to on `document` while mounted); `false`: none |
| `limit`          | `limit`                                 | `number`                      |                      | Maximum number of results                                                                                                      |
| `navigate-label` | `navigateLabel`                         | `string`                      | `'to navigate'`      | Footer hint after ↑ ↓                                                                                                          |
| `select-label`   | `selectLabel`                           | `string`                      | `'to select'`        | Footer hint after ↵                                                                                                            |
| `close-label`    | `closeLabel`                            | `string`                      | `'to close'`         | Footer hint after Esc                                                                                                          |
| `@select`        | `onSelect`                              | `(item: CommandItem) => void` |                      | A command was run                                                                                                              |
| —                | `navigate`                              | `(to: string) => void`        |                      | Router navigation for `to` (e.g. react-router's `useNavigate()`)                                                               |

Vue navigates with the app's router when vue-router is installed
(`$router.push(to)`), React with `navigate`; both fall back to
`location.assign(to)`. Other attributes go to the `<dialog>`.

### CommandItem

| Field         | Type                                             | Description                                                                                  |
| ------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `id`          | `string`                                         | Unique key                                                                                   |
| `label`       | `string`                                         |                                                                                              |
| `group`       | `string`                                         | Listed under this label                                                                      |
| `description` | `string`                                         | Secondary text, searched too                                                                 |
| `icon`        | Vue: `string \| Component` · React: `ReactNode`  | A string is an image URL; decorative                                                         |
| `shortcut`    | `string[]`                                       | Keys shown on the inline-end (e.g. `['⌘', 'S']`); informative, the palette doesn't bind them |
| `keywords`    | `string[]`                                       | Extra search terms                                                                           |
| `to`          | Vue: `string \| RouteLocation` · React: `string` | Route to go to                                                                               |
| `disabled`    | `boolean`                                        | Shown but can't be run                                                                       |
| `action`      | `() => void`                                     | Called when run                                                                              |

Running a command (Enter, click) closes the palette, emits `select`, calls
`action`, then navigates to `to`.

### Search

- Case- and accent-insensitive ("edit" finds "Éditer").
- Every word of the query must be found in the label, the group, a keyword or
  the description.
- Ranking: the label starts with the query, then a word of the label does,
  then the label contains it, then only the other fields match; ties keep the
  items' order.
- An empty query lists every command, in order.
- Groups are listed in the order of their first command — by their best
  match while searching.

## Keyboard

| Key               | Action                                                                |
| ----------------- | --------------------------------------------------------------------- |
| ⌘K / Ctrl+K       | Opens or closes the palette, from anywhere                            |
| ↓ / ↑             | Next / previous enabled option, wrapping around; it scrolls into view |
| Enter             | Runs the active option                                                |
| Escape            | Closes the palette                                                    |
| Home / End, ← / → | Move the caret in the input (not overridden)                          |
| Typing            | Filters; the first enabled option becomes active                      |

The pointer activates the option it moves over; a click runs it. A click on
the backdrop closes the palette.

## Accessibility

- A native modal `<dialog>`, named by `label` (`aria-label`): `role="dialog"`
  and `aria-modal` are implied and the page behind is inert, so the focus is
  trapped without a script (Tab can still reach the browser's UI).
- [ARIA combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)
  with a listbox popup: the input keeps the focus (`role="combobox"`,
  `aria-expanded="true"`, `aria-controls`, `aria-autocomplete="list"`) and
  points at the active option with `aria-activedescendant`; the active option
  has `aria-selected="true"`. Clicks inside the palette don't take the focus
  away from the input.
- Groups are `role="group"`, labelled by their visible label
  (`aria-labelledby`).
- Disabled options have `aria-disabled="true"`.
- Shortcut keys are hidden from assistive technology and exposed with
  `aria-keyshortcuts` instead (`['⌘', 'N']` → `Meta+N`) — only for a key
  combination, a sequence such as `['G', 'D']` gets none.
- The empty message is a `role="status"` live region: "No results" is
  announced.
- The footer is a visual aid, hidden from assistive technology: the combobox
  role already conveys the keys.
- Opening resets the query and focuses the input; closing returns the focus to
  the element focused before opening (also when a command runs, before its
  action).
- The active option is shown by a tint and a bar on its inline-start (not by
  color alone), and by an outline in forced colors.
- The page doesn't scroll behind an open palette
  (`:root:has(.command-palette:modal)`).
- Animations use the duration tokens: instant under reduced motion.

## Custom properties

| Variable                          | Default                                               |
| --------------------------------- | ----------------------------------------------------- |
| `--od-command-palette-width`      | `40rem`                                               |
| `--od-command-palette-offset`     | `min(10dvh, 6rem)` — space above, from `tablet` up    |
| `--od-command-palette-max-height` | `min(24rem, 60dvh)` — of the list, which then scrolls |
| `--od-command-palette-bg`         | `var(--od-color-surface-raised)`                      |
| `--od-command-palette-backdrop`   | `--od-color-bg` at 60% (blurred)                      |
