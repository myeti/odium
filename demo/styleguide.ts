// The styleguide: categories of components, one page per component, one
// panel per example. Examples are the files of demo/showcases/<component>/,
// ordered by their name (`1-styles.vue`, `2-icons.vue`…); each exports a
// `meta` (title, description) from a plain <script> block.
//
// The code shown under an example is its implementation only (see
// `implementation`): without the meta block, and without the parts marked
// demo-only — `<!-- demo -->` … `<!-- /demo -->` in the template,
// `// demo` … `// /demo` in the script — such as the buttons that drive the
// example or a note on it.
//
// An example may have a React twin, `<n>-<slug>.tsx` beside it: the same
// example with @odium-ui/react, type-checked, shown as its React code (never
// rendered). Its HTML is the one the example renders (see markup.ts).
import type { Component } from 'vue'
import {
  AppWindow,
  BellRing,
  ChartColumn,
  KeyRound,
  MessagesSquare,
  Compass,
  Palette,
  PanelsTopLeft,
  SquareMousePointer,
  Table,
  TextCursorInput,
  Type,
} from '@lucide/vue'

export type StyleguideEntry = {
  name: string
  title: string
  description: string
  // The Page layout of the component's page (default: a scrolling page).
  layout?: 'paper' | 'screen'
}

export type Category = {
  name: string
  title: string
  icon: Component
  description: string
  components: StyleguideEntry[]
}

const entry = (
  name: string,
  title: string,
  description: string,
  layout?: StyleguideEntry['layout'],
): StyleguideEntry => ({
  name,
  title,
  description,
  layout,
})

export const categories: Category[] = [
  {
    name: 'foundations',
    title: 'Foundations',
    icon: Palette,
    description: 'Principles and design values: color, spacing, shape, type, motion.',
    components: [
      entry('principles', 'Principles', 'What Odium UI is for, and the rules every component follows.', 'paper'),
      entry('color', 'Color', 'Surfaces, lines, text, the accent from one brand color, status and data colors.'),
      entry(
        'spacing',
        'Spacing',
        'A short scale, about doubling, for gaps and paddings; density, control sizes, breakpoints.',
      ),
      entry('shape', 'Shape', 'Small radii, and elevation from three soft shadows.'),
      entry('typography', 'Typography', 'One sans family, one mono, a compact type scale.'),
      entry('motion', 'Motion', 'Short, functional transitions; none under reduced motion.'),
    ],
  },
  {
    name: 'layout',
    title: 'Layout',
    icon: PanelsTopLeft,
    description: 'The application shell, page structure, grids, panels and cards.',
    components: [
      entry('main-menu', 'MainMenu', 'The side menu: brand, navigation and user, retractable, a drawer on phones.'),
      entry(
        'page',
        'Page',
        'The page: header, body, aside, footer — scrolling, as a reading column, as a screen, or before the app.',
      ),
      entry('page-header', 'PageHeader', "The page's title row, with its actions and the app's tools."),
      entry('heading', 'Heading', 'A title with a subtitle and slots, dividing a page or titling a group.'),
      entry('grid', 'Grid', 'A 12-column grid that collapses to one column in narrow containers.'),
      entry('panel', 'Panel', 'The surface for a block of content: a header, a body, a footer.'),
      entry('stat-card', 'StatCard', 'A key figure with its trend and change.'),
      entry('metric-card', 'MetricCard', 'A live measure against a total, with a progress bar.'),
      entry('media-card', 'MediaCard', 'An image or a cover with a title, text and actions.'),
      entry('profile-card', 'ProfileCard', 'A person: avatar, name, role, stats and actions.'),
      entry('action-card', 'ActionCard', 'A whole-card link or button to a task.'),
      entry(
        'pricing-card',
        'PricingCard',
        'A plan: price, period, features and a call to action; one can be featured.',
      ),
      entry('disclosure', 'Disclosure', 'Content shown or hidden by its title, alone or in a group.'),
    ],
  },
  {
    name: 'navigation',
    title: 'Navigation',
    icon: Compass,
    description: 'Moving between pages and views.',
    components: [
      entry('tabs', 'Tabs', 'Views of the same content, one at a time.'),
      entry('breadcrumb', 'Breadcrumb', 'The trail from the root to the current page.'),
      entry('dropdown', 'Dropdown', 'A menu of actions, opened by a button.'),
      entry('pagination', 'Pagination', 'Pages of a long list or table.'),
      entry('quick-menu', 'QuickMenu', 'On this page: links to its headings, the section being read marked.'),
      entry('command-palette', 'CommandPalette', 'A ⌘K menu to search and run commands.'),
    ],
  },
  {
    name: 'actions',
    title: 'Actions',
    icon: SquareMousePointer,
    description: 'Buttons and the toolbars that hold them.',
    components: [
      entry(
        'button',
        'Button',
        'A button, or a link styled as one: a style for its meaning, an appearance for its weight.',
      ),
      entry('toolbar', 'Toolbar', 'Filters and actions over a table, a list or a chart.'),
    ],
  },
  {
    name: 'elements',
    title: 'Elements',
    icon: Type,
    description: 'Small elements: avatars, badges, tags, text, dividers, code, quotes, stacks.',
    components: [
      entry('avatar', 'Avatar', 'A picture or initials, with a status; in overlapping groups.'),
      entry('badge', 'Badge', 'A status or a count, as a pill.'),
      entry('tag', 'Tag', 'A label for a category or a keyword, optionally removable.'),
      entry('text', 'Text', 'Secondary text: muted, smaller, stronger, truncated. CSS only.'),
      entry('stack', 'Stack', 'Spacing between blocks, without margins: columns, rows, rules. CSS only.'),
      entry('divider', 'Divider', 'A rule between two parts, with an optional text (“or”). CSS only.'),
      entry('code', 'Code', 'Inline code: the native <code>, styled.'),
      entry('code-block', 'CodeBlock', 'A block of code with a title, line numbers and a copy button.'),
      entry('quote', 'Quote', 'A quotation with its author and source.'),
    ],
  },
  {
    name: 'form',
    title: 'Form',
    icon: TextCursorInput,
    description: 'Fields, every input control and their validation.',
    components: [
      entry('field', 'Field', 'A label, a hint and an error around a control; validation on submit.'),
      entry('string-input', 'StringInput', 'One line of text: text, email, URL, phone, search.'),
      entry('secret-input', 'SecretInput', 'A password, with a reveal toggle.'),
      entry('text-input', 'TextInput', 'Several lines of text, growing with its content.'),
      entry('number-input', 'NumberInput', 'A number, with steppers and bounds.'),
      entry('slider-input', 'SliderInput', 'A number picked on a track.'),
      entry('range-input', 'RangeInput', 'A range: two thumbs on one track.'),
      entry('date-input', 'DateInput', 'A date, a time, a month or a week.'),
      entry('select-input', 'SelectInput', 'One choice among a short list (the native select).'),
      entry('combobox', 'Combobox', 'A searchable select, for one value or several.'),
      entry('suggestions', 'Suggestions', 'Values suggested while typing in a text control.'),
      entry('tags-input', 'TagsInput', 'A list of free-form values, typed one by one.'),
      entry('checkbox-input', 'CheckboxInput', 'One yes / no choice, as a checkbox.'),
      entry('switch-input', 'SwitchInput', 'A setting turned on or off, applied at once.'),
      entry('checkboxes', 'Checkboxes', 'Several choices among a few options.'),
      entry('radioboxes', 'Radioboxes', 'One choice among a few options, all visible.'),
      entry('toggle-input', 'ToggleInput', 'A segmented control: one choice (or several) among a few.'),
      entry('color-input', 'ColorInput', 'A color: typed, picked, or from swatches.'),
      entry('file-input', 'FileInput', 'Files picked with a button.'),
      entry('file-drop-input', 'FileDropInput', 'Files dropped on a zone, or picked.'),
    ],
  },
  {
    name: 'feedback',
    title: 'Feedback',
    icon: BellRing,
    description: 'Messages, states and progress.',
    components: [
      entry('toast', 'Toast', 'A short message that comes and goes, with an optional action.'),
      entry('announcement', 'Announcement', 'A message in the page: information, warnings, errors.'),
      entry('empty-state', 'EmptyState', 'What fills a place with nothing to show yet.'),
      entry('notification-list', 'NotificationList', 'Notifications, grouped by day, read or unread.'),
      entry('tooltip', 'Tooltip', 'A short description of a control, on hover and focus.'),
      entry('loader', 'Loader', 'Something is loading: inline, over a block or the page.'),
      entry('progress-bar', 'ProgressBar', 'The progress of a task, or a share, as a bar.'),
      entry('progress-circle', 'ProgressCircle', 'The progress of a task, or a share, as a ring.'),
    ],
  },
  {
    name: 'dialogs',
    title: 'Dialogs',
    icon: AppWindow,
    description: 'Modals, confirmations, alerts and popovers.',
    components: [
      entry('modal', 'Modal', 'A dialog over the page, for a task or a form.'),
      entry('confirm', 'Confirm', 'A yes / no question before an action.'),
      entry('alert-dialog', 'AlertDialog', 'A message that must be acknowledged.'),
      entry('popover', 'Popover', 'A panel anchored to its trigger: filters, notifications, a small form.'),
    ],
  },
  {
    name: 'authentication',
    title: 'Authentication',
    icon: KeyRound,
    description: 'Signing in and signing up, before the app: every step and every answer.',
    components: [
      entry(
        'auth-box',
        'AuthBox',
        'The frame of a step — brand, title, subtitle — and the steps built in it: sign in, magic link, sign up.',
      ),
    ],
  },
  {
    name: 'chat',
    title: 'Chat',
    icon: MessagesSquare,
    description: 'Conversations: a window, embedded or floating, its messages and its composer.',
    components: [
      entry('chat', 'Chat', 'A conversation window: header, log, composer — embedded or picture in picture.'),
      entry('chat-message', 'ChatMessage', 'A message: theirs or yours, in runs, with a status, or typing.'),
      entry('chat-composer', 'ChatComposer', 'The bar to write and send a message, with your tools.'),
    ],
  },
  {
    name: 'tables',
    title: 'Data',
    icon: Table,
    description: 'Tables, lists and label / value pairs.',
    components: [
      entry(
        'table',
        'Table',
        'Rows and columns: sorting, selection, sticky header, loading, empty state, custom cells.',
      ),
      entry('list', 'List', 'Items with a title, details and actions.'),
      entry('description-list', 'DescriptionList', 'Label / value pairs: details of a record.'),
    ],
  },
  {
    name: 'charts',
    title: 'Charts',
    icon: ChartColumn,
    description: 'Dependency-free charts: columns, lines, pies and donuts.',
    components: [
      entry('column-chart', 'ColumnChart', 'Values per category, grouped or stacked.'),
      entry('line-chart', 'LineChart', 'Values over time, one or several series.'),
      entry('pie-chart', 'PieChart', 'Parts of a whole.'),
      entry('donut-chart', 'DonutChart', 'Parts of a whole, with the total in the middle.'),
    ],
  },
]

export type StyleguidePage = StyleguideEntry & { category: Category; path: string }

export const styleguide: StyleguidePage[] = categories.flatMap((category) =>
  category.components.map((component) => ({
    ...component,
    category,
    path: `/styleguide/${category.name}/${component.name}`,
  })),
)

// An example's metadata, exported by its file.
export type ExampleMeta = {
  title: string
  description?: string
  // The example is itself a surface (a panel, a card): shown without a panel
  // around it.
  bare?: boolean
}

// An example's source as shown: what implements it, nothing about the demo.
export function implementation(source: string): string {
  const code = source
    // The meta block: its title and description are shown above the example.
    .replace(/<script lang="ts">\s*export const meta[\s\S]*?<\/script>\s*/, '')
    // Demo-only parts, with their markers.
    .replace(/^[ \t]*<!-- demo -->[\s\S]*?<!-- \/demo -->[ \t]*\n/gm, '')
    .replace(/^[ \t]*\/\/ demo\n[\s\S]*?^[ \t]*\/\/ \/demo\n/gm, '')
  return (
    pruneImports(code)
      // A script block left with comments only, or nothing.
      .replace(/<script setup lang="ts">(?:\s*\/\/[^\n]*)*\s*<\/script>\s*/, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  )
}

// Without the demo-only parts, some imported names are used no more: they go,
// and their import line if nothing is left.
function pruneImports(source: string): string {
  const imports = /^import (type )?(\w+)?(?:, )?(?:\{([^}]*)\})? from ('[^']+')\n/gm
  const rest = source.replace(imports, '')
  const used = (name: string) => new RegExp(`\\b${name}\\b`).test(rest)
  return source.replace(imports, (_, type: string | undefined, main: string | undefined, names = '', from) => {
    const kept = (names as string)
      .split(',')
      .map((name) => name.trim())
      .filter(
        (name) =>
          name &&
          used(
            name
              .replace(/^type /, '')
              .split(' as ')
              .pop()!,
          ),
      )
    const parts = [main && used(main) ? main : '', kept.length ? `{ ${kept.join(', ')} }` : ''].filter(Boolean)
    return parts.length ? `import ${type ?? ''}${parts.join(', ')} from ${from}\n` : ''
  })
}

export type Example = ExampleMeta & {
  name: string
  component: Component
  source: string
  // The React twin's source, if there is one.
  react?: string
  path: string
}

const modules = import.meta.glob<{ default: Component; meta?: ExampleMeta }>('./showcases/*/*.vue', { eager: true })
// The same files as text: shown under each example.
const sources = import.meta.glob<string>('./showcases/*/*.vue', { eager: true, query: '?raw', import: 'default' })
// The React twins, as text.
const reactSources = import.meta.glob<string>('./showcases/*/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export function examples(component: string): Example[] {
  return Object.entries(modules)
    .flatMap(([path, module]) => {
      const [, folder, file] = path.match(/^\.\/showcases\/([^/]+)\/([^/]+)\.vue$/)!
      if (folder !== component) return []
      const name = file.replace(/^\d+-/, '')
      return [
        {
          title: name.charAt(0).toUpperCase() + name.slice(1).replaceAll('-', ' '),
          ...module.meta,
          name,
          component: module.default,
          source: implementation(sources[path] ?? ''),
          react: reactSources[path.replace(/\.vue$/, '.tsx')]?.trim(),
          path: `demo/showcases/${folder}/${file}.vue`,
        },
      ]
    })
    .sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }))
}
