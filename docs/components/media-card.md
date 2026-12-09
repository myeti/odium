# MediaCard

A card with an image on top (fixed aspect ratio), a title, a text and footer
actions. Same surface as a [Panel](./panel.md). With `to`, the whole card is a
link and lifts on hover.

## Usage

```vue
<MediaCard title="Quarterly review" text="Revenue, churn and the roadmap." image="/covers/q4.jpg" to="/reports/q4">
  <template #footer>
    <Button small soft>Share</Button>
  </template>
</MediaCard>
```

```tsx
<MediaCard
  title="Quarterly review"
  text="Revenue, churn and the roadmap."
  image="/covers/q4.jpg"
  to="/reports/q4"
  footer={<ShareButton />}
/>
```

```html
<article class="media-card">
  <div class="media-card_media"><img src="/covers/q4.jpg" alt="" /></div>
  <div class="media-card_body">
    <h3 class="media-card_title"><a class="media-card_link" href="/reports/q4">Quarterly review</a></h3>
    <p class="media-card_text">Revenue, churn and the roadmap.</p>
  </div>
  <footer class="media-card_footer">…</footer>
</article>
```

## Elements

| Class                | Description                                          |
| -------------------- | ---------------------------------------------------- |
| `.media-card`        | Block — `<article>`                                  |
| `.media-card_media`  | Cover: `aspect-ratio` box, image cropped to fill it  |
| `.media-card_body`   | Title, text, default slot                            |
| `.media-card_title`  | `<h3>`                                               |
| `.media-card_link`   | With `to`: the title's link, stretched over the card |
| `.media-card_text`   | Muted text                                           |
| `.media-card_footer` | Actions, above the stretched link                    |

## Props

| Vue slot / prop | React prop | Type                                             | Description                                               |
| --------------- | ---------- | ------------------------------------------------ | --------------------------------------------------------- |
| `title`         | `title`    | `string`                                         | Required                                                  |
| `text`          | `text`     | `string`                                         |                                                           |
| `image`         | `image`    | `string`                                         | Image URL                                                 |
| `image-alt`     | `imageAlt` | `string`                                         | `''` (decorative) by default                              |
| `media` slot    | `media`    | `ReactNode`                                      | Replaces the image (video, chart…)                        |
| default slot    | `children` |                                                  | After the text                                            |
| `footer` slot   | `footer`   | `ReactNode`                                      | Actions                                                   |
| `to`            | `to`       | Vue: `string \| RouteLocation` · React: `string` | The card is a link                                        |
| —               | `linkAs`   | `ElementType`                                    | Router link (defaults to MainMenu's `linkAs`, then `<a>`) |

## Accessibility

- An `<article>` with an `<h3>` title.
- With `to`, the title is the link (its name is the title, not the whole
  card's text); a pseudo-element stretches it over the card. Footer actions
  stay separate buttons above it. The card shows the link's focus ring.
- The image is decorative unless you give `imageAlt`.

## Custom properties

| Variable                  | Default                   |
| ------------------------- | ------------------------- |
| `--od-media-card-ratio`   | `16 / 9`                  |
| `--od-media-card-bg`      | `var(--od-color-surface)` |
| `--od-media-card-shadow`  | `var(--od-shadow-m)`      |
| `--od-media-card-padding` | `var(--od-space-m)`       |
