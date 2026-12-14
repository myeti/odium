// Vue ↔ React parity: both implementations must render the same markup.
// Renders every case with both builds (packages/*/dist) on the server and compares the
// HTML, ignoring what legitimately differs: generated ids and the attributes
// pointing to them, attribute order, and boolean attribute spelling.
//
//   npm test   (builds first)

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement as r } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createSSRApp, h as v } from 'vue'
import { renderToString } from '@vue/server-renderer'
import * as R from '../packages/react/dist/react/index.js'
import * as V from '../packages/vue/dist/vue/index.js'

// Attributes holding generated ids: normalize their values rather than dropping
// them, so missing ARIA / linking attributes in either framework are caught.
const idAttrs = new Set([
  'id',
  'for',
  'name',
  'popovertarget',
  'aria-labelledby',
  'aria-describedby',
  'aria-controls',
  'aria-activedescendant',
  'aria-owns',
  'list',
  'form',
  'headers',
])

const ignored = new Set(['data-v-app'])

function normalizeTag(tag) {
  const match = tag.match(/^<([a-zA-Z][\w-]*)([\s\S]*?)(\/?)>$/)
  if (!match) return tag
  const [, name, rest] = match
  const attrs = []
  for (const [, key, , value = ''] of rest.matchAll(/([^\s=/]+)(="([^"]*)")?/g)) {
    const k = key.toLowerCase()
    if (ignored.has(k)) continue
    // Vue writes an empty `style` attribute when there's no style.
    if (k === 'style' && value === '') continue
    if (idAttrs.has(k)) {
      if (value !== '') attrs.push(`${k}="__id__"`)
      continue
    }
    // React writes `inputMode`, `tabIndex`…; Vue writes `value` for `value=""`.
    attrs.push(value === '' ? k : `${k}="${value.replace(/;\s*$/, '').replace(/:\s*/g, ':').replace(/;\s*/g, ';')}"`)
  }
  attrs.sort()
  return `<${name.toLowerCase()}${attrs.length ? ' ' + attrs.join(' ') : ''}>`
}

function normalize(html) {
  return (
    html
      .replace(/<!--[\s\S]*?-->/g, '')
      // React 19 adds resource hints for images.
      .replace(/<link rel="preload"[^>]*>/g, '')
      .replace(/<\/(input|img|path|br|hr|circle|rect|line|polyline|stop)>/g, '')
      .replace(/<[a-zA-Z][^<>]*>/g, normalizeTag)
      .replace(/>\s+</g, '><')
      // Whitespace before a tag (template formatting) collapses in the browser.
      .replace(/\s+</g, '<')
  )
}

const react = (Component, props = {}, ...children) => renderToStaticMarkup(r(Component, props, ...children))
const vue = async (Component, props = {}, slots) =>
  renderToString(createSSRApp({ render: () => v(Component, props, slots) }))

// [name, react render, vue render]
const cases = [
  [
    'Button',
    () => react(R.Button, { main: true, plain: true, small: true }, 'Save'),
    () => vue(V.Button, { main: true, plain: true, small: true }, () => 'Save'),
  ],
  [
    'Button (link)',
    () => react(R.Button, { to: '/x', soft: true }, 'Go'),
    () => vue(V.Button, { to: '/x', soft: true }, () => 'Go'),
  ],
  [
    'Heading',
    () => react(R.Heading, { title: 'T', subtitle: 'S', level: 3, right: 'R', success: true, soft: true }),
    () => vue(V.Heading, { title: 'T', subtitle: 'S', level: 3, success: true, soft: true }, { right: () => 'R' }),
  ],
  [
    'PageHeader',
    () => react(R.PageHeader, { title: 'T', subtitle: 'S', left: 'L', center: 'C', right: 'R', end: 'E' }),
    () =>
      vue(
        V.PageHeader,
        { title: 'T', subtitle: 'S' },
        { left: () => 'L', center: () => 'C', right: () => 'R', end: () => 'E' },
      ),
  ],
  [
    'Panel',
    () => react(R.Panel, { title: 'T', subtitle: 'S', header: 'H', footer: 'F', main: true, framed: true }, 'Body'),
    () =>
      vue(
        V.Panel,
        { title: 'T', subtitle: 'S', main: true, framed: true },
        { header: () => 'H', footer: () => 'F', default: () => 'Body' },
      ),
  ],
  [
    'Grid',
    () => react(R.Grid, { cols: 3 }, r(R.GridItem, { spanCols: 2 }, 'x')),
    () => vue(V.Grid, { cols: 3 }, () => v(V.GridItem, { spanCols: 2 }, () => 'x')),
  ],
  [
    'Brand',
    () => react(R.Brand, { title: 'Acme', subtitle: 'Admin', logo: '/l.svg' }),
    () => vue(V.Brand, { title: 'Acme', subtitle: 'Admin', logo: '/l.svg' }),
  ],
  [
    'UserCard',
    () => react(R.UserCard, { username: 'Ada Lovelace', email: 'a@b.c' }),
    () => vue(V.UserCard, { username: 'Ada Lovelace', email: 'a@b.c' }),
  ],
  [
    'Nav',
    () =>
      react(
        R.Nav,
        {},
        r(
          R.NavGroup,
          { label: 'G' },
          r(R.NavItem, { title: 'A', to: '/a', tag: '2' }),
          r(R.NavItem, { title: 'P' }, r(R.NavItem, { title: 'C', to: '/c' })),
        ),
      ),
    () =>
      vue(V.Nav, {}, () =>
        v(V.NavGroup, { label: 'G' }, () => [
          v(V.NavItem, { title: 'A', to: '/a', tag: '2' }),
          v(V.NavItem, { title: 'P' }, () => v(V.NavItem, { title: 'C', to: '/c' })),
        ]),
      ),
  ],
  [
    'Field + StringInput',
    () => react(R.Field, { label: 'L', hint: 'H' }, r(R.StringInput, { required: true, main: true })),
    () => vue(V.Field, { label: 'L', hint: 'H' }, () => v(V.StringInput, { required: true, main: true })),
  ],
  ['NumberInput', () => react(R.NumberInput, { min: 0, max: 5 }), () => vue(V.NumberInput, { min: 0, max: 5 })],
  [
    'SelectInput',
    () => react(R.SelectInput, { options: ['a', 'b'], placeholder: 'Pick' }),
    () => vue(V.SelectInput, { options: ['a', 'b'], placeholder: 'Pick' }),
  ],
  [
    'Checkboxes',
    () => react(R.Checkboxes, { options: ['a', 'b'], defaultValue: ['a'] }),
    () => vue(V.Checkboxes, { options: ['a', 'b'], modelValue: ['a'] }),
  ],
  [
    'ToggleInput',
    () => react(R.ToggleInput, { options: ['a', 'b'], defaultValue: 'a' }),
    () => vue(V.ToggleInput, { options: ['a', 'b'], modelValue: 'a' }),
  ],
  ['SliderInput', () => react(R.SliderInput, { defaultValue: 40 }), () => vue(V.SliderInput, { modelValue: 40 })],
  ['TagsInput', () => react(R.TagsInput, { defaultValue: ['x'] }), () => vue(V.TagsInput, { modelValue: ['x'] })],
  [
    'ColorInput',
    () => react(R.ColorInput, { defaultValue: '#336699' }),
    () => vue(V.ColorInput, { modelValue: '#336699' }),
  ],
  [
    'Announcement',
    () => react(R.Announcement, { title: 'T', warn: true }, 'Message'),
    () => vue(V.Announcement, { title: 'T', warn: true }, () => 'Message'),
  ],
  [
    'ProgressBar',
    () => react(R.ProgressBar, { value: 40, label: 'Upload' }),
    () => vue(V.ProgressBar, { value: 40, label: 'Upload' }),
  ],
  [
    'ProgressCircle',
    () => react(R.ProgressCircle, { value: 40, 'aria-label': 'Done' }),
    () => vue(V.ProgressCircle, { value: 40, 'aria-label': 'Done' }),
  ],
  ['Loader', () => react(R.Loader, { size: 'small' }), () => vue(V.Loader, { size: 'small' })],
  [
    'Breadcrumb',
    () => react(R.Breadcrumb, { items: [{ label: 'Home', to: '/' }, { label: 'Here' }] }),
    () => vue(V.Breadcrumb, { items: [{ label: 'Home', to: '/' }, { label: 'Here' }] }),
  ],
  [
    'QuickMenu',
    () =>
      react(R.QuickMenu, {
        items: [
          { id: 'a', label: 'A' },
          { id: 'b', label: 'B', level: 3 },
        ],
      }),
    () =>
      vue(V.QuickMenu, {
        items: [
          { id: 'a', label: 'A' },
          { id: 'b', label: 'B', level: 3 },
        ],
      }),
  ],
  [
    'QuickMenu (collecting)',
    () => react(R.QuickMenu, { title: 'Contents' }),
    () => vue(V.QuickMenu, { title: 'Contents' }),
  ],
  [
    'Page (screen)',
    () =>
      react(
        R.Page,
        { layout: 'screen' },
        r(
          R.Grid,
          { fill: true },
          r(
            R.Panel,
            { fill: true, scroll: true },
            r(R.Table, { fill: true, columns: [{ key: 'a', label: 'A' }], rows: [{ id: 1, a: 'x' }] }),
          ),
        ),
      ),
    () =>
      vue(V.Page, { layout: 'screen' }, () =>
        v(V.Grid, { fill: true }, () =>
          v(V.Panel, { fill: true, scroll: true }, () =>
            v(V.Table, { fill: true, columns: [{ key: 'a', label: 'A' }], rows: [{ id: 1, a: 'x' }] }),
          ),
        ),
      ),
  ],
  [
    'Page (paper)',
    () => react(R.Page, { layout: 'paper' }, 'Body'),
    () => vue(V.Page, { layout: 'paper' }, () => 'Body'),
  ],
  [
    'Page (aside)',
    () => react(R.Page, { aside: 'A' }, 'Body'),
    () => vue(V.Page, {}, { aside: () => 'A', default: () => 'Body' }),
  ],
  ['Pagination', () => react(R.Pagination, { page: 5, pages: 20 }), () => vue(V.Pagination, { page: 5, pages: 20 })],
  [
    'Table',
    () => react(R.Table, { columns: [{ key: 'a', label: 'A', sortable: true }], rows: [{ id: 1, a: 'x' }] }),
    () => vue(V.Table, { columns: [{ key: 'a', label: 'A', sortable: true }], rows: [{ id: 1, a: 'x' }] }),
  ],
  [
    'List',
    () => react(R.List, { divided: true }, r(R.ListItem, { title: 'T', subtitle: 'S', meta: 'M' })),
    () => vue(V.List, { divided: true }, () => v(V.ListItem, { title: 'T', subtitle: 'S', meta: 'M' })),
  ],
  [
    'StatCard',
    () => react(R.StatCard, { label: 'Revenue', value: '€12K', delta: 4.2 }),
    () => vue(V.StatCard, { label: 'Revenue', value: '€12K', delta: 4.2 }),
  ],
  ['Disclosure', () => react(R.Disclosure, { title: 'Q' }, 'A'), () => vue(V.Disclosure, { title: 'Q' }, () => 'A')],
  [
    'NotificationItem',
    () => react(R.NotificationItem, { title: 'T', message: 'M', new: true }),
    () => vue(V.NotificationItem, { title: 'T', message: 'M', new: true }),
  ],
  [
    'Tooltip',
    () => react(R.Tooltip, { text: 'Tip' }, r('button', {}, 'B')),
    () => vue(V.Tooltip, { text: 'Tip' }, () => v('button', {}, 'B')),
  ],
  [
    'Modal',
    () => react(R.Modal, { title: 'T', footer: 'F' }, 'Body'),
    () => vue(V.Modal, { title: 'T' }, { footer: () => 'F', default: () => 'Body' }),
  ],
  [
    'Confirm',
    () => react(R.Confirm, { title: 'T', message: 'M', danger: true }),
    () => vue(V.Confirm, { title: 'T', message: 'M', danger: true }),
  ],
  [
    'Toast',
    () => react(R.Toast, { title: 'T', message: 'M', success: true }),
    () => vue(V.Toast, { title: 'T', message: 'M', success: true }),
  ],
  [
    'Tabs',
    () => react(R.Tabs, { defaultValue: 'a' }, r(R.Tab, { name: 'a', title: 'A' }, 'Panel A')),
    () => vue(V.Tabs, { modelValue: 'a' }, () => v(V.Tab, { name: 'a', title: 'A' }, () => 'Panel A')),
  ],
  [
    'Dropdown',
    () => react(R.Dropdown, { label: 'Menu' }, r(R.DropdownItem, {}, 'Edit')),
    () => vue(V.Dropdown, { label: 'Menu' }, () => v(V.DropdownItem, {}, () => 'Edit')),
  ],
  [
    'NotificationList',
    () =>
      react(
        R.NotificationList,
        { title: 'Inbox' },
        r(R.NotificationGroup, { label: 'Today' }, r(R.NotificationItem, { title: 'T' })),
      ),
    () =>
      vue(V.NotificationList, { title: 'Inbox' }, () =>
        v(V.NotificationGroup, { label: 'Today' }, () => v(V.NotificationItem, { title: 'T' })),
      ),
  ],
  [
    'PricingCard',
    () => react(R.PricingCard, { name: 'Pro', price: '€29', period: '/ month', features: ['A', 'B'], featured: true }),
    () => vue(V.PricingCard, { name: 'Pro', price: '€29', period: '/ month', features: ['A', 'B'], featured: true }),
  ],
  [
    'ActionCard',
    () => react(R.ActionCard, { title: 'T', description: 'D', to: '/x' }),
    () => vue(V.ActionCard, { title: 'T', description: 'D', to: '/x' }),
  ],
  [
    'ColumnChart',
    () => react(R.ColumnChart, { labels: ['a', 'b'], series: [{ name: 'S', values: [1, 2] }] }),
    () => vue(V.ColumnChart, { labels: ['a', 'b'], series: [{ name: 'S', values: [1, 2] }] }),
  ],
  [
    'LineChart',
    () => react(R.LineChart, { labels: ['a', 'b'], series: [{ name: 'S', values: [1, 2] }] }),
    () => vue(V.LineChart, { labels: ['a', 'b'], series: [{ name: 'S', values: [1, 2] }] }),
  ],
  [
    'MetricCard',
    () =>
      react(R.MetricCard, {
        label: 'Memory',
        value: '2.2 GB',
        total: '7.6 GB',
        progress: 29,
        caption: 'c',
        warn: true,
      }),
    () =>
      vue(V.MetricCard, { label: 'Memory', value: '2.2 GB', total: '7.6 GB', progress: 29, caption: 'c', warn: true }),
  ],
  [
    'Tag',
    () => react(R.Tag, { label: 'Design', soft: true, removable: true }),
    () => vue(V.Tag, { label: 'Design', soft: true, removable: true }),
  ],
  [
    'CodeBlock',
    () => react(R.CodeBlock, { code: 'a\nb', title: 'f.ts', language: 'ts', lineNumbers: true }),
    () => vue(V.CodeBlock, { code: 'a\nb', title: 'f.ts', language: 'ts', lineNumbers: true }),
  ],
  [
    'Quote',
    () => react(R.Quote, { author: 'A', source: 'S' }, 'Q'),
    () => vue(V.Quote, { author: 'A', source: 'S' }, () => 'Q'),
  ],
  ['Combobox', () => react(R.Combobox, { options: ['a', 'b'] }), () => vue(V.Combobox, { options: ['a', 'b'] })],
  [
    'Combobox (multiple)',
    () => react(R.Combobox, { options: [{ label: 'A', value: 'a' }], multiple: true, defaultValue: ['a'] }),
    () => vue(V.Combobox, { options: [{ label: 'A', value: 'a' }], multiple: true, modelValue: ['a'] }),
  ],
  [
    'CommandPalette',
    () => react(R.CommandPalette, { items: [{ id: 'a', label: 'Open', group: 'G', shortcut: ['⌘', 'O'] }] }),
    () => vue(V.CommandPalette, { items: [{ id: 'a', label: 'Open', group: 'G', shortcut: ['⌘', 'O'] }] }),
  ],
  [
    'Avatar',
    () => react(R.Avatar, { name: 'Ada Lovelace', status: 'online', size: 'large' }),
    () => vue(V.Avatar, { name: 'Ada Lovelace', status: 'online', size: 'large' }),
  ],
  [
    'AvatarGroup',
    () => react(R.AvatarGroup, { items: [{ name: 'A B' }, { name: 'C D' }, { name: 'E F' }], max: 2, label: 'Team' }),
    () => vue(V.AvatarGroup, { items: [{ name: 'A B' }, { name: 'C D' }, { name: 'E F' }], max: 2, label: 'Team' }),
  ],
  [
    'Badge',
    () => react(R.Badge, { count: 120, danger: true, plain: true, floating: true, hiddenText: 'unread' }),
    () => vue(V.Badge, { count: 120, danger: true, plain: true, floating: true, hiddenText: 'unread' }),
  ],
  [
    'Badge (label)',
    () => react(R.Badge, { label: 'Paid', success: true, dot: true }),
    () => vue(V.Badge, { label: 'Paid', success: true, dot: true }),
  ],
  [
    'EmptyState',
    () => react(R.EmptyState, { title: 'T', description: 'D', small: true, actions: 'A' }),
    () => vue(V.EmptyState, { title: 'T', description: 'D', small: true }, { actions: () => 'A' }),
  ],
  [
    'Toolbar',
    () => react(R.Toolbar, { label: 'Filters', small: true, end: 'E' }, 'S'),
    () => vue(V.Toolbar, { label: 'Filters', small: true }, { default: () => 'S', end: () => 'E' }),
  ],
  [
    'Popover',
    () => react(R.Popover, { title: 'T', label: 'Open', actions: 'A', footer: 'F' }, 'Body'),
    () =>
      vue(V.Popover, { title: 'T', label: 'Open' }, { actions: () => 'A', footer: () => 'F', default: () => 'Body' }),
  ],
  [
    'DescriptionList',
    () => react(R.DescriptionList, { columns: 2, inline: true }, r(R.DescriptionItem, { label: 'L', value: 'V' })),
    () => vue(V.DescriptionList, { columns: 2, inline: true }, () => v(V.DescriptionItem, { label: 'L', value: 'V' })),
  ],
  [
    'GridItem (sticky)',
    () => react(R.GridItem, { sticky: true, spanCols: 4 }, 'x'),
    () => vue(V.GridItem, { sticky: true, spanCols: 4 }, () => 'x'),
  ],
  ['StringInput (small)', () => react(R.StringInput, { small: true }), () => vue(V.StringInput, { small: true })],
  [
    'MainMenu',
    () => react(R.MainMenu, { retracted: true }, 'Nav'),
    () => vue(V.MainMenu, { retracted: true }, () => 'Nav'),
  ],
  [
    'DonutChart',
    () =>
      react(R.DonutChart, {
        items: [
          { label: 'a', value: 1 },
          { label: 'b', value: 3 },
        ],
      }),
    () =>
      vue(V.DonutChart, {
        items: [
          { label: 'a', value: 1 },
          { label: 'b', value: 3 },
        ],
      }),
  ],
  [
    'AuthBox',
    () => react(R.AuthBox, { title: 'T', subtitle: 'S', level: 2, brand: 'B' }, 'Body'),
    () => vue(V.AuthBox, { title: 'T', subtitle: 'S', level: 2 }, { brand: () => 'B', default: () => 'Body' }),
  ],
  ['AuthBox (title only)', () => react(R.AuthBox, { title: 'T' }), () => vue(V.AuthBox, { title: 'T' })],
  [
    'Heading (flush)',
    () => react(R.Heading, { title: 'T', flush: true, main: true }),
    () => vue(V.Heading, { title: 'T', flush: true, main: true }),
  ],
  [
    'Panel (fit)',
    () => react(R.Panel, { title: 'T', fit: true, scroll: true }, 'Body'),
    () => vue(V.Panel, { title: 'T', fit: true, scroll: true }, () => 'Body'),
  ],
  [
    'Chat (feed, own message named)',
    () => react(R.Chat, { title: 'T', feed: true }, r(R.ChatMessage, { own: true, author: 'Me', time: '9:00' }, 'Hi')),
    () =>
      vue(
        V.Chat,
        { title: 'T', feed: true },
        { default: () => v(V.ChatMessage, { own: true, author: 'Me', time: '9:00' }, () => 'Hi') },
      ),
  ],
  [
    'GridItem (spans by width)',
    () => react(R.GridItem, { spanCols: 0, spanColsMedium: 4, spanColsLarge: 3 }, 'x'),
    () => vue(V.GridItem, { spanCols: 0, spanColsMedium: 4, spanColsLarge: 3 }, () => 'x'),
  ],
  [
    'Chat',
    () => react(R.Chat, { title: 'T', subtitle: 'S', left: 'L', actions: 'A', composer: 'C' }, 'Messages'),
    () =>
      vue(
        V.Chat,
        { title: 'T', subtitle: 'S' },
        { left: () => 'L', actions: () => 'A', composer: () => 'C', default: () => 'Messages' },
      ),
  ],
  [
    'Chat (pip)',
    () => react(R.Chat, { title: 'T', pip: true, label: 'Log' }),
    () => vue(V.Chat, { title: 'T', pip: true, label: 'Log' }),
  ],
  [
    'ChatMessage',
    () => react(R.ChatMessage, { author: 'Ada Lovelace', time: '10:42', datetime: '2026-12-14T10:42' }, 'Hi'),
    () => vue(V.ChatMessage, { author: 'Ada Lovelace', time: '10:42', datetime: '2026-12-14T10:42' }, () => 'Hi'),
  ],
  [
    'ChatMessage (own, status)',
    () => react(R.ChatMessage, { own: true, time: '10:43', status: 'Read' }, 'Hello'),
    () => vue(V.ChatMessage, { own: true, time: '10:43', status: 'Read' }, () => 'Hello'),
  ],
  [
    'ChatMessage (continued, error, no avatar)',
    () => react(R.ChatMessage, { author: 'Ada', continued: true, error: true, avatar: false, status: 'Not sent' }, 'x'),
    () =>
      vue(V.ChatMessage, { author: 'Ada', continued: true, error: true, avatar: false, status: 'Not sent' }, () => 'x'),
  ],
  [
    'ChatMessage (typing)',
    () => react(R.ChatMessage, { author: 'Ada', typing: true }),
    () => vue(V.ChatMessage, { author: 'Ada', typing: true }),
  ],
  ['ChatComposer', () => react(R.ChatComposer, { tools: 'T' }), () => vue(V.ChatComposer, {}, { tools: () => 'T' })],
  [
    'ChatComposer (value, disabled)',
    () => react(R.ChatComposer, { defaultValue: 'Hi', disabled: true, placeholder: 'P', label: 'L', sendLabel: 'S' }),
    () => vue(V.ChatComposer, { modelValue: 'Hi', disabled: true, placeholder: 'P', label: 'L', sendLabel: 'S' }),
  ],
  [
    'Page (auth)',
    () => react(R.Page, { layout: 'auth', footer: 'F' }, 'Box'),
    () => vue(V.Page, { layout: 'auth' }, { default: () => 'Box', footer: () => 'F' }),
  ],
  [
    'AlertDialog',
    () => react(R.AlertDialog, { title: 'Notice', message: 'Saved', success: true }),
    () => vue(V.AlertDialog, { title: 'Notice', message: 'Saved', success: true }),
  ],
  [
    'CheckboxInput',
    () => react(R.CheckboxInput, { label: 'Accept', defaultValue: true }),
    () => vue(V.CheckboxInput, { label: 'Accept', modelValue: true }),
  ],
  [
    'SwitchInput',
    () => react(R.SwitchInput, { label: 'Alerts', defaultValue: true }),
    () => vue(V.SwitchInput, { label: 'Alerts', modelValue: true }),
  ],
  [
    'DateInput',
    () => react(R.DateInput, { type: 'date', defaultValue: '2026-12-14' }),
    () => vue(V.DateInput, { type: 'date', modelValue: '2026-12-14' }),
  ],
  [
    'SecretInput',
    () => react(R.SecretInput, { defaultValue: 'secret' }),
    () => vue(V.SecretInput, { modelValue: 'secret' }),
  ],
  [
    'TextInput',
    () => react(R.TextInput, { rows: 4, defaultValue: 'Hello' }),
    () => vue(V.TextInput, { rows: 4, modelValue: 'Hello' }),
  ],
  [
    'Radioboxes',
    () => react(R.Radioboxes, { options: ['a', 'b'], defaultValue: 'a' }),
    () => vue(V.Radioboxes, { options: ['a', 'b'], modelValue: 'a' }),
  ],
  [
    'RangeInput',
    () => react(R.RangeInput, { defaultValue: [20, 80] }),
    () => vue(V.RangeInput, { modelValue: [20, 80] }),
  ],
  ['FileInput', () => react(R.FileInput, { accept: '.pdf' }), () => vue(V.FileInput, { accept: '.pdf' })],
  [
    'FileDropInput',
    () => react(R.FileDropInput, { accept: 'image/*', multiple: true }),
    () => vue(V.FileDropInput, { accept: 'image/*', multiple: true }),
  ],
  [
    'Field + Suggestions',
    () => react(R.Field, { label: 'City' }, r(R.StringInput, {}), r(R.Suggestions, { items: ['Paris', 'Lyon'] })),
    () => vue(V.Field, { label: 'City' }, () => [v(V.StringInput, {}), v(V.Suggestions, { items: ['Paris', 'Lyon'] })]),
  ],
  [
    'ColorInput (toned, small)',
    () => react(R.ColorInput, { defaultValue: '#336699', main: true, small: true }),
    () => vue(V.ColorInput, { modelValue: '#336699', main: true, small: true }),
  ],
  [
    'DisclosureGroup',
    () => react(R.DisclosureGroup, { exclusive: true }, r(R.Disclosure, { title: 'Q1' }, 'A1')),
    () => vue(V.DisclosureGroup, { exclusive: true }, () => v(V.Disclosure, { title: 'Q1' }, () => 'A1')),
  ],
  [
    'Dropdown (label + separator)',
    () =>
      react(
        R.Dropdown,
        { label: 'More' },
        r(R.DropdownLabel, {}, 'Actions'),
        r(R.DropdownItem, {}, 'Edit'),
        r(R.DropdownSeparator, {}),
        r(R.DropdownItem, { danger: true }, 'Delete'),
      ),
    () =>
      vue(V.Dropdown, { label: 'More' }, () => [
        v(V.DropdownLabel, {}, () => 'Actions'),
        v(V.DropdownItem, {}, () => 'Edit'),
        v(V.DropdownSeparator, {}),
        v(V.DropdownItem, { danger: true }, () => 'Delete'),
      ]),
  ],
  [
    'MediaCard',
    () => react(R.MediaCard, { src: '/cover.png', alt: 'Cover', title: 'T', description: 'D' }),
    () => vue(V.MediaCard, { src: '/cover.png', alt: 'Cover', title: 'T', description: 'D' }),
  ],
  [
    'ProfileCard',
    () =>
      react(R.ProfileCard, {
        name: 'Ada Lovelace',
        role: 'Engineer',
        stats: [{ label: 'Projects', value: '12' }],
      }),
    () =>
      vue(V.ProfileCard, {
        name: 'Ada Lovelace',
        role: 'Engineer',
        stats: [{ label: 'Projects', value: '12' }],
      }),
  ],
  [
    'PieChart',
    () =>
      react(R.PieChart, {
        items: [
          { label: 'A', value: 2 },
          { label: 'B', value: 3 },
        ],
      }),
    () =>
      vue(V.PieChart, {
        items: [
          { label: 'A', value: 2 },
          { label: 'B', value: 3 },
        ],
      }),
  ],
]

for (const [name, renderReact, renderVue] of cases) {
  test(name, async () => {
    assert.equal(normalize(renderReact()), normalize(await renderVue()))
  })
}
