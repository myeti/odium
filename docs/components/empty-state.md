# EmptyState

What fills a page, a panel, a table or a list with nothing to show yet: an
icon, a title, a description and actions, centered.

## Usage

```vue
<EmptyState :icon="FolderOpen" title="No reports yet" description="Reports you create appear here.">
  <template #actions><Button main plain>New report</Button></template>
</EmptyState>

<Table …><template #empty><EmptyState small title="No results" /></template></Table>
```

```tsx
<EmptyState
  icon={<FolderOpen />}
  title="No reports yet"
  description="…"
  actions={
    <Button main plain>
      New report
    </Button>
  }
/>
```

```html
<div class="empty-state">
  <span class="empty-state_icon"><svg aria-hidden="true">…</svg></span>
  <p class="empty-state_title">No reports yet</p>
  <div class="empty-state_description">Reports you create appear here.</div>
  <div class="empty-state_actions">…</div>
</div>
```

## Elements

| Class                      | Description                                         |
| -------------------------- | --------------------------------------------------- |
| `.empty-state`             | Block, centered, at most 28rem wide                 |
| `.empty-state_icon`        | Icon in a soft circle                               |
| `.empty-state_title`       | `<p>`, not a heading: the page outline stays intact |
| `.empty-state_description` | Muted text (or the default slot)                    |
| `.empty-state_actions`     | Buttons, centered, wrapping                         |

## Modifiers

| Class    | Description                                                         |
| -------- | ------------------------------------------------------------------- |
| `.small` | Less padding, smaller icon and title: table bodies, lists, popovers |

## Props

| Vue prop      | React prop    | Type                                         | Description                    |
| ------------- | ------------- | -------------------------------------------- | ------------------------------ |
| `title`       | `title`       | `string`                                     |                                |
| `description` | `description` | `string`                                     | Or the default slot / children |
| `icon`        | `icon`        | Vue `string \| Component`, React `ReactNode` |                                |
| `small`       | `small`       | `boolean`                                    |                                |
| `#actions`    | `actions`     | slot / `ReactNode`                           |                                |

## Accessibility

Plain text: shown in place of the content, it is read in order. The icon is
decorative.

## Custom properties

| Variable                     | Default                    |
| ---------------------------- | -------------------------- |
| `--od-empty-state-icon-size` | `2.5rem` (`1.75rem` small) |
