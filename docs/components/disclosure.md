# Disclosure

An expandable block — FAQ entries, advanced settings — on the native
`<details>` / `<summary>`. The chevron turns and the content's height animates
where the browser supports `::details-content` and `interpolate-size`; it
opens instantly elsewhere. Items sharing a `name` form an exclusive accordion.
See [DisclosureGroup](./disclosure-group.md) to draw several as one block.

## Usage

```vue
<Disclosure title="Can I export my dashboards?">
  <p>Yes: every panel exports to CSV and PNG.</p>
</Disclosure>
<Disclosure v-model:open="advanced" title="Advanced settings" subtitle="For administrators">…</Disclosure>
<Disclosure name="faq" title="First">…</Disclosure>
<Disclosure name="faq" title="Second">…</Disclosure>
```

```tsx
<Disclosure title="Advanced settings" open={advanced} onOpenChange={setAdvanced}>…</Disclosure>
<Disclosure title="Can I export?" defaultOpen>…</Disclosure>
```

```html
<details class="disclosure" name="faq" open>
  <summary class="disclosure_summary">
    <span class="disclosure_chevron"><svg aria-hidden="true">…</svg></span>
    <span class="disclosure_text">
      <span class="disclosure_title">Can I export my dashboards?</span>
      <span class="disclosure_subtitle">…</span>
    </span>
  </summary>
  <div class="disclosure_body">…</div>
</details>
```

## Elements

| Class                  | Description                                                                   |
| ---------------------- | ----------------------------------------------------------------------------- |
| `.disclosure`          | Block — `<details>`, a bordered surface                                       |
| `.disclosure_summary`  | `<summary>`: the toggle, without the native marker                            |
| `.disclosure_chevron`  | Points to the reading direction when closed (mirrored in RTL), down when open |
| `.disclosure_text`     | Title and subtitle                                                            |
| `.disclosure_title`    | Title                                                                         |
| `.disclosure_subtitle` | Muted subtitle                                                                |
| `.disclosure_body`     | Content, aligned with the title                                               |

## Props

| Vue slot / prop        | React prop                              | Type                          | Default | Description                                              |
| ---------------------- | --------------------------------------- | ----------------------------- | ------- | -------------------------------------------------------- |
| `title` / slot `title` | `title`                                 | `string` · React: `ReactNode` |         | Required                                                 |
| `subtitle`             | `subtitle`                              | `string`                      |         |                                                          |
| `v-model:open`         | `open` / `defaultOpen` / `onOpenChange` | `boolean`                     | `false` | Kept in sync with the element through its `toggle` event |
| `name`                 | `name`                                  | `string`                      |         | Exclusive accordion: one open item per name (native)     |
| default slot           | `children`                              |                               |         | Content                                                  |

Inside an `exclusive` DisclosureGroup, `name` defaults to the group's. React
forwards other attributes to the `<details>`.

## Accessibility

- Native `<details>`: the summary is a button with an expanded / collapsed
  state, toggled with Enter or Space. Content stays searchable (find in page
  opens it).
- The chevron is decorative; visible `:focus-visible` ring on the summary.
- The animation uses the duration tokens: instant under reduced motion.

## Custom properties

| Variable                  | Default                   |
| ------------------------- | ------------------------- |
| `--od-disclosure-bg`      | `var(--od-color-surface)` |
| `--od-disclosure-padding` | `var(--od-space-m)`       |
