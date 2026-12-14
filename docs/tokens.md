# Tokens

Top-level CSS custom properties, defined on `:root`.

All sizes are in `rem`, with a 14px root — see
[responsive.md](./responsive.md#root-font-size).

| Group        | Variables                                                                                                                                                                                                                    | Source                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Gradient     | `--od-gradient-{from,to}` (the stops' source, `$gradient`), `--od-color-gradient-{from,to}` (per theme), `--od-gradient-{accent,soft,backdrop,surface}`                                                                      | `sass/themes/_<theme>.scss`    |
| Brand        | `--od-color-brand` — the accent's source (`$brand`); see [theming](./theming.md#brand-color)                                                                                                                                 | `sass/_config.scss`            |
| Colors       | `--od-color-{bg,surface,surface-raised,surface-hover,glass,glass-raised,field,border,border-strong,text,text-muted,primary,primary-soft,focus,gradient-from,gradient-to,success,warning,danger,danger-soft,chart-1…chart-6}` | `sass/themes/_<theme>.scss`    |
| Shadows      | `--od-shadow-{s,m,l}`, `--od-shadow-s-center` (no offset), `--od-shadow-bar` (below a sticky bar), `--od-shadow-edge` (lit top edge), `--od-shadow-highlight` (lit edge on solid fills), `--od-shadow-glow` (accent halo)    | `sass/themes/_<theme>.scss`    |
| Neon         | `--od-neon-radius` — halo radius of lit elements (dark theme; `0rem` in light)                                                                                                                                               | `sass/themes/_<theme>.scss`    |
| Charts       | `--od-chart-glow` — glow radius of lines and points (dark theme; `0rem` in light)                                                                                                                                            | `sass/themes/_<theme>.scss`    |
| Tints        | `--od-tint-{base,hover,active}` — share of a color in tinted backgrounds                                                                                                                                                     | `sass/themes/_<theme>.scss`    |
| Spacing      | `--od-space-{xxs,xs,s,m,l,xl,xxl}`                                                                                                                                                                                           | `sass/tokens/_spacing.scss`    |
| Radius       | `--od-radius-{none,s,m,l,full}`                                                                                                                                                                                              | `sass/tokens/_radius.scss`     |
| Border width | `--od-border-width-{thin,thick}`                                                                                                                                                                                             | `sass/tokens/_border.scss`     |
| Font family  | `--od-font-{base,display,mono}`                                                                                                                                                                                              | `sass/tokens/_typography.scss` |
| Font size    | `--od-font-size-{xxs,xs,s,m,l,xl,xxl}`                                                                                                                                                                                       | `sass/tokens/_typography.scss` |
| Font weight  | `--od-font-weight-{regular,medium,semibold,bold}`                                                                                                                                                                            | `sass/tokens/_typography.scss` |
| Line height  | `--od-line-height-{tight,base}`                                                                                                                                                                                              | `sass/tokens/_typography.scss` |
| Duration     | `--od-duration-{fast,base}`                                                                                                                                                                                                  | `sass/tokens/_motion.scss`     |
| Easing       | `--od-easing-standard`                                                                                                                                                                                                       | `sass/tokens/_motion.scss`     |

Colors, shadows and tints change with the theme; all others are theme-independent.

- `primary` is derived from `brand` at a fixed lightness per theme;
  `primary-soft`, `focus` and `danger-soft` from `primary` and `danger`.
- Control sizes (`--od-control-*`) aren't tokens set on `:root`: they're set
  by `.small` (or `od.size(small)`), see [Sizes](./forms.md#sizes).
- Every text / background color pair meets WCAG AA (≥ 4.5:1) in both themes.
- `field` is the form controls' background: a translucent veil, slightly
  lighter (dark theme) or darker (light theme) than whatever it sits on.
- `border` is for decorative separators; `border-strong` is for control
  boundaries, which need 3:1 against their background (WCAG 1.4.11).
- Durations become `0ms` under `prefers-reduced-motion: reduce`, so
  components using them need no media query of their own.
- Fonts: `--od-font-base` (Geist), `--od-font-display` (Space Grotesk,
  titles and key figures), `--od-font-mono` (Geist Mono, code and labels),
  each with system fallbacks — Odium doesn't load any font file (see
  [Getting started](./getting-started.md#fonts)).
- `--od-letter-spacing-tight` (display titles) and `--od-letter-spacing-label`
  (small uppercase labels).
