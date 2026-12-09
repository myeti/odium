# Dropdown

A menu button: a trigger opening a menu of actions or links. The menu is a
top-layer popover (never clipped by an overflowing parent), placed below the
trigger and aligned to its start by default, flipped and shifted to stay in
the viewport.

Its content is made of `DropdownItem`s (actions, links, checkable items),
`DropdownSeparator`s and `DropdownLabel`s.

## Usage

```vue
<Dropdown label="Actions">
  <DropdownItem :icon="EditIcon" hint="E" @select="edit">Edit</DropdownItem>
  <DropdownItem to="/share">Share link</DropdownItem>
  <DropdownItem disabled>Archive</DropdownItem>
  <DropdownSeparator />
  <DropdownLabel>Danger zone</DropdownLabel>
  <DropdownItem :icon="TrashIcon" danger @select="remove">Delete</DropdownItem>
</Dropdown>

<!-- Custom trigger: spread `props` on it. -->
<Dropdown align="end" menu-label="Row actions">
  <template #trigger="{ props }">
    <Button v-bind="props" soft aria-label="More" :icon-left="MoreIcon" />
  </template>
  <DropdownItem type="checkbox" :checked="wrap" @select="wrap = !wrap">Wrap lines</DropdownItem>
</Dropdown>
```

```tsx
<Dropdown label="Actions">
  <DropdownItem icon={<EditIcon />} hint="E" onSelect={edit}>Edit</DropdownItem>
  <DropdownSeparator />
  <DropdownItem danger onSelect={remove}>Delete</DropdownItem>
</Dropdown>

<Dropdown align="end" trigger={(props) => <Button {...props} soft aria-label="More" iconLeft={<MoreIcon />} />}>
  …
</Dropdown>
```

```html
<span class="dropdown_trigger">
  <button class="button" id="t" type="button" aria-haspopup="menu" aria-expanded="true" aria-controls="m">
    <span class="button_label">Actions</span>
    <span class="button_icon"
      ><span class="dropdown_chevron"><svg aria-hidden="true">…</svg></span></span
    >
  </button>
</span>
<div class="dropdown" id="m" popover="manual" role="menu" tabindex="-1" aria-labelledby="t">
  <button class="dropdown_item" type="button" role="menuitem" tabindex="-1">
    <span class="dropdown_icon"><svg aria-hidden="true">…</svg></span>
    <span class="dropdown_text">Edit</span>
    <span class="dropdown_hint">E</span>
  </button>
  <div class="dropdown_separator" role="separator"></div>
  <div class="dropdown_label" role="presentation">Danger zone</div>
  <button class="dropdown_item danger" type="button" role="menuitem" tabindex="-1">…</button>
</div>
```

## Elements

| Class                 | Description                                         |
| --------------------- | --------------------------------------------------- |
| `.dropdown_trigger`   | Wraps the trigger (its first element)               |
| `.dropdown_chevron`   | Chevron of the default trigger, turned while open   |
| `.dropdown`           | Block — the menu: `popover="manual"`, `role="menu"` |
| `.dropdown_item`      | DropdownItem: `<button>`, or `<a>` with `to`        |
| `.dropdown_icon`      | Item icon, or the check mark of a checkable item    |
| `.dropdown_text`      | Item text (truncated); used by the type-ahead       |
| `.dropdown_hint`      | Shortcut text, on the inline-end                    |
| `.dropdown_separator` | DropdownSeparator                                   |
| `.dropdown_label`     | DropdownLabel: a caption above a group of items     |

The children have no block of their own: they only exist inside a Dropdown.
Items without an icon line up with the others when some have one.

## Modifiers

| Class                     | Description                |
| ------------------------- | -------------------------- |
| `.dropdown_item.danger`   | Destructive action, in red |
| `.dropdown_item.disabled` | Dimmed, can't be activated |

## Props

### Dropdown

| Vue prop / slot                  | React prop                            | Type                                                   | Description                                                                       |
| -------------------------------- | ------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------- |
| `label`                          | `label`                               | `string`                                               | Text of the default trigger (a Button with a chevron)                             |
| `trigger` slot `{ props, open }` | `trigger(props, open)`                | Vue: scoped slot · React: `(props, open) => ReactNode` | Custom trigger; spread `props` on it (`id`, `aria-*`, click and keydown handlers) |
| `placement`                      | `placement`                           | `'bottom' \| 'top' \| 'start' \| 'end'`                | Default `bottom`; flips when there's no room                                      |
| `align`                          | `align`                               | `'start' \| 'center' \| 'end'`                         | Default `start`                                                                   |
| `menu-label`                     | `menuLabel`                           | `string`                                               | Accessible name of the menu; defaults to the trigger's (`aria-labelledby`)        |
| `v-model:open`                   | `open`, `defaultOpen`, `onOpenChange` | `boolean`                                              | Open state                                                                        |
| default slot                     | `children`                            |                                                        | Items                                                                             |

Other attributes go to the menu.

### DropdownItem

| Vue prop / event | React prop | Type                                             | Description                                               |
| ---------------- | ---------- | ------------------------------------------------ | --------------------------------------------------------- |
| `@select`        | `onSelect` | `(event: MouseEvent) => void`                    | Activated (click, Enter, Space)                           |
| `icon`           | `icon`     | Vue: `string \| Component` · React: `ReactNode`  | A string is an image URL; Vue also has an `icon` slot     |
| `to`             | `to`       | Vue: `string \| RouteLocation` · React: `string` | Renders a link                                            |
| —                | `linkAs`   | `ElementType`                                    | Router link (defaults to MainMenu's `linkAs`, then `<a>`) |
| `hint`           | `hint`     | `string`                                         | Shortcut text (e.g. `⌘K`)                                 |
| `danger`         | `danger`   | `boolean`                                        | Destructive action                                        |
| `disabled`       | `disabled` | `boolean`                                        | Focusable but not activatable                             |
| `type`           | `type`     | `'checkbox' \| 'radio'`                          | `menuitemcheckbox` / `menuitemradio`                      |
| `checked`        | `checked`  | `boolean`                                        | With `type`                                               |

An activated item closes the menu and returns the focus to the trigger,
except checkable ones (`type`), which keep it open to toggle several. They
don't change `checked` themselves: update it in `select`.

DropdownSeparator and DropdownLabel (default slot / `children`) have no props.

## Accessibility

[ARIA menu button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/).

| Key           | Action                                                                                                      |
| ------------- | ----------------------------------------------------------------------------------------------------------- |
| Enter / Space | On the trigger: opens the menu, focus on the first item. On an item: activates it                           |
| ↓ / ↑         | On the trigger: opens the menu on the first / last item. In the menu: next / previous item, wrapping around |
| Home / End    | First / last item                                                                                           |
| A character   | Next item starting with the typed characters (type-ahead)                                                   |
| Escape        | Closes the menu, focus back on the trigger                                                                  |
| Tab           | Closes the menu and moves on from the trigger                                                               |

- The trigger has `aria-haspopup="menu"`, `aria-expanded` and
  `aria-controls`; the menu is labelled by the trigger (or `menuLabel`).
- Opened with a pointer, the focus goes to the menu itself (no item
  highlighted); the arrow keys then start from the top. The pointer moves the
  focus to the item it's over.
- A click outside the menu and the trigger closes it.
- Items are `tabindex="-1"`: the menu is a single stop in the tab sequence.
  Disabled items stay focusable (`aria-disabled`), so they can be discovered.
- Icons are decorative; an icon-only custom trigger needs an `aria-label`.
- DropdownLabel is a visual caption (`role="presentation"`), not a group
  label.

## Custom properties

| Variable                   | Default                        |
| -------------------------- | ------------------------------ |
| `--od-dropdown-min-width`  | `10rem`                        |
| `--od-dropdown-max-width`  | `20rem`                        |
| `--od-dropdown-max-height` | `20rem`, then the menu scrolls |
