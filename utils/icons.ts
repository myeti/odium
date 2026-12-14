// Built-in icons as SVG path data (24×24 viewBox, 2px round stroke), rendered
// by each implementation's internal Icon component. Directional icons
// (chevrons, arrows) are mirrored by components under `:dir(rtl)` when needed.
export const icons = {
  chevronDown: ['m6 9 6 6 6-6'],
  chevronUp: ['m6 15 6-6 6 6'],
  chevronLeft: ['m15 6-6 6 6 6'],
  chevronRight: ['m9 6 6 6-6 6'],
  chevronsLeft: ['m11 6-6 6 6 6', 'm18 6-6 6 6 6'],
  chevronsRight: ['m6 6 6 6-6 6', 'm13 6 6 6-6 6'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  check: ['M20 6 9 17l-5-5'],
  copy: [
    'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1Z',
    'M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  ],
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z', 'M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0'],
  eyeOff: [
    'M2 12s3.5-7 10-7c1.6 0 3 .4 4.2 1',
    'M22 12s-3.5 7-10 7c-1.6 0-3-.4-4.2-1',
    'M9.9 9.9a3 3 0 0 0 4.2 4.2',
    'm3 3 18 18',
  ],
  upload: ['M12 15V4', 'm7 9 5-5 5 5', 'M4 20h16'],
  file: ['M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z', 'M14 3v5h5'],
  info: ['M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0', 'M12 16v-4', 'M12 8h.01'],
  success: ['M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0', 'm8.5 12 2.5 2.5 4.5-5'],
  warning: [
    'M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z',
    'M12 9v4',
    'M12 17h.01',
  ],
  danger: ['M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0', 'm15 9-6 6', 'm9 9 6 6'],
  bell: ['M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9', 'M10.3 21a1.9 1.9 0 0 0 3.4 0'],
  more: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  search: ['M4 11a7 7 0 1 0 14 0 7 7 0 1 0-14 0', 'm20 20-3.5-3.5'],
  sortUp: ['m8 10 4-4 4 4', 'M12 6v12'],
  sortDown: ['m8 14 4 4 4-4', 'M12 18V6'],
  sort: ['m8 9 4-4 4 4', 'm8 15 4 4 4-4'],
  externalLink: ['M14 4h6v6', 'M10 14 20 4', 'M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5'],
  spinner: ['M12 3a9 9 0 1 0 9 9'],
  send: [
    'M14.5 21.7a.5.5 0 0 0 .9 0l6.5-19a.5.5 0 0 0-.6-.6l-19 6.5a.5.5 0 0 0 0 .9l7.9 3.2a2 2 0 0 1 1.1 1.1z',
    'm21.9 2.1-11 11',
  ],
} as const

export type IconName = keyof typeof icons
