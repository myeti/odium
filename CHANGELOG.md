# Changelog

All notable changes to Odium are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project
follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html) — before
1.0.0, a minor version may break the API.

## [Unreleased]

## [0.1.1] — 2026-12-09

### Fixed

- Badge: the default and `plain` appearances drew a border in the text
  color; only `outline` has one.

### Added

- README screenshots (dashboard in both themes, a table, a styleguide page,
  the phone layout and drawer).
- Package: `repository`, `homepage` and `bugs` links; the changelog is
  shipped in the package.
- README rewritten for the library's users; working on the repository moved
  to `CONTRIBUTING.md`.
- Demo: display settings from the URL (`?theme=`, `?dir=`, `?density=`,
  `?attached=`).

## [0.1.0] — 2026-12-09

First version: an SCSS core with Vue 3 and React 19 implementations rendering
the same markup.

### Added

- **SCSS core** (`odium/sass`, `odium/sass/tools`, `odium/css`): tokens as
  `--od-*` custom properties, dark and light themes (or following the
  system), one brand color deriving the accent of both themes, runtime
  density, three breakpoints and container queries, everything in the
  `odium` cascade layer.
- **Tools**: tones (`main`, `danger`, `warn`, `success`, `invert` × default,
  `soft`, `plain`), shared control sizes (`small`, also set by a container),
  breakpoint, accessibility and truncation mixins.
- **Layout**: MainMenu (floating or attached, retractable, an off-canvas
  drawer on phones), Brand, Nav, NavGroup, NavItem (with sub-items),
  UserCard, Page (header, aside, footer), PageHeader, Heading, Grid,
  GridItem, Panel, Disclosure, DisclosureGroup, StatCard, MetricCard,
  MediaCard, ProfileCard, ActionCard, PricingCard.
- **Navigation**: Tabs, Breadcrumb, Dropdown, Pagination, QuickMenu,
  CommandPalette.
- **Actions**: Button, Toolbar.
- **Elements**: Avatar, AvatarGroup, Badge, Tag, CodeBlock, Quote; CSS-only
  `<code>`, `.text` and `.stack`.
- **Form**: native `<form>` validation (Standard Schema, e.g. zod), Field,
  StringInput, SecretInput, TextInput, NumberInput, SliderInput, RangeInput,
  DateInput, SelectInput, Combobox, Suggestions, TagsInput, CheckboxInput,
  SwitchInput, Checkboxes, Radioboxes, ToggleInput, ColorInput, FileInput,
  FileDropInput.
- **Feedback**: Toast, Announcement, EmptyState, NotificationList, Tooltip,
  Loader, ProgressBar, ProgressCircle.
- **Dialogs**: Modal, Confirm, AlertDialog, Popover.
- **Data**: Table (sorting, selection, sticky header, loading), List,
  DescriptionList.
- **Charts**, dependency-free: ColumnChart, LineChart, PieChart, DonutChart.
- **Accessibility**: WCAG 2.2 AA in both themes, APG keyboard patterns,
  RTL with logical properties only, forced colors, reduced motion and
  transparency.
- **Docs**: principles and design values, conventions, theming, tokens,
  responsive, forms, one page per component.
- **Demo**: a simulated dashboard and a styleguide with one page per
  component, built with Odium only.
- **Tooling**: Vue ↔ React markup parity test, ESLint, Stylelint (rem only,
  logical properties, tokens), Prettier.

[Unreleased]: https://github.com/myeti/odium/compare/v0.1.1...HEAD
[0.1.1]: https://github.com/myeti/odium/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/myeti/odium/releases/tag/v0.1.0
