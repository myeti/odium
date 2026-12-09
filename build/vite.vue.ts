import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { entries, root } from './entries.ts'

export default defineConfig({
  root,
  plugins: [vue(), dts({ processor: 'vue', entryRoot: 'vue', include: ['vue'], outDir: 'dist/vue' })],
  build: {
    outDir: 'dist/vue',
    emptyOutDir: true,
    lib: { entry: entries('vue'), formats: ['es'] },
    rolldownOptions: {
      external: ['vue'],
      output: { entryFileNames: '[name].js', chunkFileNames: '_chunks/[name]-[hash].js' },
    },
  },
})
