// Stylelint: SCSS conventions, and Odium's principles enforced — rem only,
// logical properties only, tokens only in components, revisited BEM classes.
export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    // rem (and em for sizes relative to the text) only.
    'unit-disallowed-list': ['px', 'pt', 'cm', 'mm', 'in', 'pc'],
    // Logical properties only: never left / right / top / bottom.
    'property-disallowed-list': [
      /^(margin|padding|border)-(left|right|top|bottom)/,
      /^border-(top|bottom)-(left|right)-radius$/,
      /^(left|right|top|bottom)$/,
      /^(min-|max-)?(width|height)$/,
    ],
    'declaration-property-value-disallowed-list': {
      'text-align': ['left', 'right'],
      float: ['left', 'right'],
      clear: ['left', 'right'],
      resize: ['horizontal', 'vertical'],
    },
    // Revisited BEM: `.block`, `.block_element`, modifiers as plain words.
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(-[a-z0-9]+)*(_[a-z0-9]+(-[a-z0-9]+)*)?$',
      { message: (selector) => `Expected "${selector}" to be .block, .block_element or a modifier (kebab-case)` },
    ],
    // Alpha and OKLCH lightness as numbers (rgb(0 0 0 / 0.4), oklch(0.76 …)).
    'alpha-value-notation': 'number',
    'lightness-notation': 'number',
    // Odium's custom properties are prefixed.
    'custom-property-pattern': ['^od-[a-z0-9-]+$', { message: (name) => `Expected "${name}" to start with --od-` }],
    // Sass placeholders and private mixins (`-vars`).
    'scss/at-mixin-pattern': null,
    'scss/dollar-variable-pattern': null,
    // Selectors are ordered by component, not by specificity.
    'no-descending-specificity': null,
    // Comments sit right above what they describe; `//` alone separates
    // paragraphs of a header comment.
    'scss/double-slash-comment-empty-line-before': null,
    'scss/comment-no-empty': null,
    // No autoprefixer: the few prefixes still needed are written by hand.
    'property-no-vendor-prefix': [true, { ignoreProperties: ['text-size-adjust'] }],
    'custom-property-empty-line-before': null,
  },
  overrides: [
    {
      // Components use tokens: no raw colors.
      files: ['sass/components/**/*.scss'],
      rules: {
        'color-no-hex': true,
        'color-named': 'never',
        'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla'],
      },
    },
  ],
}
