# Brand

Logo, title and subtitle. Goes in the [MainMenu](./main-menu.md) header.
When the menu is retracted, only the logo remains.

## Usage

```vue
<Brand title="Acme" subtitle="Admin" logo="/logo.svg" />
<!-- or any markup as logo -->
<Brand title="Acme"><template #logo><AcmeLogo /></template></Brand>
```

```tsx
<Brand title="Acme" subtitle="Admin" logo="/logo.svg" />
<Brand title="Acme" logo={<AcmeLogo />} />
```

```html
<div class="brand">
  <span class="brand_logo"><img src="/logo.svg" alt="" /></span>
  <span class="brand_text">
    <span class="brand_title">Acme</span>
    <span class="brand_subtitle">Admin</span>
  </span>
</div>
```

## Elements

| Class             | Description              |
| ----------------- | ------------------------ |
| `.brand`          | Block                    |
| `.brand_logo`     | Logo (image or svg)      |
| `.brand_text`     | Title + subtitle wrapper |
| `.brand_title`    | Title                    |
| `.brand_subtitle` | Subtitle                 |

## Props

| Prop       | Type                                            | Description                      |
| ---------- | ----------------------------------------------- | -------------------------------- |
| `title`    | `string`                                        | Required                         |
| `subtitle` | `string`                                        |                                  |
| `logo`     | Vue: `string \| Component` · React: `ReactNode` | A string is used as an image URL |

Vue also has a `logo` slot.

## Accessibility

The logo is decorative (`alt=""`): the title names the brand.

## Custom properties

| Variable               | Default |
| ---------------------- | ------- |
| `--od-brand-logo-size` | `2rem`  |
