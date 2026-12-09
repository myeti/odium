<template>
  <!-- The accent gradient (the theme's stops), a ring cut out. -->
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="odium-logo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style="stop-color: var(--od-color-gradient-from)" />
        <stop offset="1" style="stop-color: var(--od-color-gradient-to)" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="7" fill="url(#odium-logo)" />
    <circle cx="16" cy="16" r="7.5" fill="none" stroke="var(--od-color-bg)" stroke-width="3" />
  </svg>
</template>
