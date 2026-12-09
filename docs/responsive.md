# Responsive

Odium is mobile-first and targets screens from phones to 4K.

## Breakpoints

| Name      | Min width | ≈ px at default font size |
| --------- | --------- | ------------------------- |
| `mobile`  | 0         | 0                         |
| `tablet`  | 48rem     | 768                       |
| `desktop` | 64rem     | 1024                      |

In media queries, `rem` is relative to the browser's default font size (not
the root font size), so breakpoints also follow the user's browser settings.

Override with `@use '@odium-ui/sass' with ($breakpoints: (...))`.

## Root font size

Every size in Odium is in `rem`, so the root font size sets the density of the
whole UI. It defaults to 14px (`0.875` × the browser default), for a compact
look:

```scss
@use '@odium-ui/sass' with (
  $root-font-size: 0.875
);
```

## Scaling on large screens

`$font-scale` multiplies the root font size from a breakpoint up. None by
default:

```scss
@use '@odium-ui/sass' with (
  $font-scale: (
    desktop: 1.25,
  )
);
```

## Mixins

```scss
@use '@odium-ui/sass/tools' as od;

.x {
  @include od.up(tablet) { ... }               // tablet and desktop
  @include od.down(tablet) { ... }             // mobile only
  @include od.between(tablet, desktop) { ... } // tablet only
}
```

## Container queries

Page and Panel bodies are size containers (`container-type: inline-size`), so
components adapt to the space they actually get, not only to the viewport: a
[Grid](./components/grid.md) collapses to one column in a container narrower
than `36rem` (e.g. inside a narrow Panel), and cards, announcements and
notification lists rearrange themselves in narrow containers.
