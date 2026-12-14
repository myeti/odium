// Linting: TypeScript, Vue single-file components, React hooks. Formatting is
// Prettier's: eslint-config-prettier turns off the rules it covers.
import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import { defineConfig } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import vue from 'eslint-plugin-vue'
import globals from 'globals'
import ts from 'typescript-eslint'

export default defineConfig(
  { ignores: ['**/dist/', 'node_modules/', 'packages/sass/scss/'] },
  js.configs.recommended,
  ts.configs.recommended,
  vue.configs['flat/recommended'],
  {
    files: ['**/*.vue'],
    languageOptions: { parserOptions: { parser: ts.parser } },
  },
  {
    files: ['react/**/*.{ts,tsx}', 'demo/**/*.tsx'],
    extends: [reactHooks.configs.flat['recommended-latest']],
  },
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      // Props destructured out of the native ones (`const { schema, ...native }`).
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
      // Components are registered as `Od<Name>` (defineOptions).
      'vue/multi-word-component-names': 'off',
      // Slot props aren't normalized: Field's `labelId` is passed as typed.
      'vue/attribute-hyphenation': ['warn', 'always', { ignore: ['labelId'] }],
      // Optional props are typed (`?:`): undefined is their default.
      'vue/require-default-prop': 'off',
    },
  },
  {
    // Cells hold any value: `format: (v: number) => …` must type-check.
    files: ['utils/table.ts', 'vue/table/Table.vue', 'react/table/Table.tsx'],
    rules: { '@typescript-eslint/no-explicit-any': 'off' },
  },
  prettier,
)
