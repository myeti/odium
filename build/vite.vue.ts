import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { entries, root } from './entries.ts'

export default defineConfig({
  root,
  // Declarations mirror the sources (dist/vue, dist/utils), so the components'
  // relative imports of the shared utils resolve in the package too. Wipe the
  // full `dist/` (including `dist/utils/`) before building so deleted utils
  // never leave stale `.d.ts` files behind.
  plugins: [
    {
      name: 'clean-dist',
      buildStart() {
        rmSync(resolve(root, 'packages/vue/dist'), { recursive: true, force: true })
      },
    },
    vue(),
    dts({ processor: 'vue', entryRoot: '.', include: ['vue', 'utils'], outDirs: 'packages/vue/dist' }),
  ],
  build: {
    outDir: 'packages/vue/dist/vue',
    emptyOutDir: false,
    lib: { entry: entries('vue'), formats: ['es'] },
    rolldownOptions: {
      external: ['vue'],
      output: { entryFileNames: '[name].js', chunkFileNames: '_chunks/[name]-[hash].js' },
    },
  },
})
