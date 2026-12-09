# Components

## Layout

- [MainMenu](./main-menu.md)
  - [Brand](./brand.md)
  - [Nav](./nav.md)
    - [NavGroup](./nav-group.md)
    - [NavItem](./nav-item.md) — with sub-items
  - [UserCard](./user-card.md)
- [Page](./page.md)
  - [PageHeader](./page-header.md)
- [Heading](./heading.md)
- [Grid](./grid.md)
  - [GridItem](./grid-item.md)
- [Panel](./panel.md)
- Cards
  - [StatCard](./stat-card.md)
  - [MediaCard](./media-card.md)
  - [ProfileCard](./profile-card.md)
  - [ActionCard](./action-card.md)
  - [PricingCard](./pricing-card.md)
  - [MetricCard](./metric-card.md)
- [Disclosure](./disclosure.md)
  - [DisclosureGroup](./disclosure-group.md)

## Navigation

- [Tabs](./tabs.md) (with Tab)
- [Dropdown](./dropdown.md) (with DropdownItem, DropdownSeparator, DropdownLabel)
- [Breadcrumb](./breadcrumb.md)
- [Pagination](./pagination.md)
- [QuickMenu](./quick-menu.md)
- [CommandPalette](./command-palette.md) — ⌘K command menu
- [Popover](./popover.md)

## Actions

- [Button](./button.md)
- [Toolbar](./toolbar.md)

## Elements

- [Avatar](./avatar.md)
  - [AvatarGroup](./avatar-group.md)
- [Badge](./badge.md)
- [Tag](./tag.md)
- [Code](./code.md) — styles the native `<code>`, no component
- [CodeBlock](./code-block.md)
- [Quote](./quote.md)
- [Text](./text.md) — CSS only
- [Stack](./stack.md) — CSS only

## Form

See [Forms](../forms.md) for the concepts (validation, common props, slots).

- [Form](./form.md) — the native `<form>`, no component
- [Field](./field.md)
- Controls
  - [StringInput](./string-input.md)
  - [SecretInput](./secret-input.md)
  - [TextInput](./text-input.md)
  - [NumberInput](./number-input.md)
  - [SliderInput](./slider-input.md)
  - [RangeInput](./range-input.md)
  - [DateInput](./date-input.md)
  - [SelectInput](./select-input.md)
  - [Combobox](./combobox.md) — searchable select
  - [FileInput](./file-input.md)
  - [FileDropInput](./file-drop-input.md)
  - [TagsInput](./tags-input.md)
  - [CheckboxInput](./checkbox-input.md)
  - [SwitchInput](./switch-input.md)
  - [Checkboxes](./checkboxes.md)
  - [Radioboxes](./radioboxes.md)
  - [ToggleInput](./toggle-input.md)
  - [ColorInput](./color-input.md)
- [Suggestions](./suggestions.md)

## Feedback

- [Modal](./modal.md)
  - [Confirm](./confirm.md) — with `useConfirm()` / `confirm()`
  - [AlertDialog](./alert-dialog.md) — with `useAlert()` / `alert()`
- [Toast](./toast.md) — with `useToast()` / `toast()`, `toast.promise()`
- [Announcement](./announcement.md)
- [EmptyState](./empty-state.md)
- [NotificationList](./notification-list.md)
  - [NotificationGroup](./notification-group.md)
  - [NotificationItem](./notification-item.md)
- [Tooltip](./tooltip.md)
- [Loader](./loader.md)
- [ProgressBar](./progress-bar.md)
- [ProgressCircle](./progress-circle.md)

## Authentication

- [LoginBox](./login-box.md) — email and password
- [RegisterBox](./register-box.md) — sign-up by email, then the confirmation
- [MagicLinkBox](./magic-link-box.md) — a sign-in link, with an optional one-time code
- [AuthBox](./auth-box.md) — their frame, for your own steps
- The `auth` layout of a [Page](./page.md#layouts)

## Data

- [Table](./table.md)
- [List](./list.md)
  - [ListItem](./list-item.md)
- [DescriptionList](./description-list.md)
  - [DescriptionItem](./description-item.md)

## Charts

See [Charts](./charts.md) for the shared data model, colors and accessibility.

- [ColumnChart](./column-chart.md)
- [LineChart](./line-chart.md)
- [PieChart](./pie-chart.md)
- [DonutChart](./donut-chart.md)
