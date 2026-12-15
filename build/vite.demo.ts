import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { root } from './entries.ts'

// Demo app. `@odium-ui/*` imports resolve to the sources, so the demo uses the
// library exactly like a consumer would, with HMR and no build step.
export default defineConfig({
  root: resolve(root, 'demo'),
  base: './',
  // Template comments kept, even in production: the styleguide's HTML code
  // skips what `<!-- demo -->` marks.
  plugins: [vue({ template: { compilerOptions: { comments: true } } })],
  resolve: {
    alias: [
      { find: /^@odium-ui\/sass$/, replacement: resolve(root, 'sass/index.scss') },
      { find: /^@odium-ui\/sass\/tools$/, replacement: resolve(root, 'sass/tools/_index.scss') },
      { find: /^@odium-ui\/vue$/, replacement: resolve(root, 'vue/index.ts') },
      { find: /^@odium-ui\/vue\/(.*)$/, replacement: resolve(root, 'vue/$1/index.ts') },
    ],
  },
})
