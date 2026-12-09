# DescriptionItem

One pair of a [DescriptionList](./description-list.md): a label (`<dt>`) and
its value (`<dd>`).

## Usage

```vue
<DescriptionItem label="Amount" value="€1,250.00" />
<DescriptionItem label="Owner"><Avatar name="Ada Lovelace" size="small" decorative /> Ada Lovelace</DescriptionItem>
<DescriptionItem><template #label><code>space-m</code></template>1rem</DescriptionItem>
```

```tsx
<DescriptionItem label="Amount" value="€1,250.00" />
<DescriptionItem label={<code>space-m</code>}>1rem</DescriptionItem>
```

## Elements

| Class                       | Description               |
| --------------------------- | ------------------------- |
| `.description-item`         | Block — `<div>`           |
| `.description-item_term`    | `<dt>`, muted, small      |
| `.description-item_details` | `<dd>`, wraps long values |

## Props

| Vue prop | React prop | Type                                                  | Description                    |
| -------- | ---------- | ----------------------------------------------------- | ------------------------------ |
| `label`  | `label`    | Vue `string` (or the `label` slot), React `ReactNode` |                                |
| `value`  | `value`    | `string \| number`                                    | Or the default slot / children |
