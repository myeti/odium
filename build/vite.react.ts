import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { entries, root } from './entries.ts'

export default defineConfig({
  root,
  // Declarations mirror the sources (dist/react, dist/utils), so the
  // components' relative imports of the shared utils resolve in the package
  // too. Wipe the full `dist/` before building so deleted utils never leave
  // stale `.d.ts` files behind.
  plugins: [
    {
      name: 'clean-dist',
      buildStart() {
        rmSync(resolve(root, 'packages/react/dist'), { recursive: true, force: true })
      },
    },
    react(),
    dts({ entryRoot: '.', include: ['react', 'utils'], outDirs: 'packages/react/dist' }),
  ],
  build: {
    outDir: 'packages/react/dist/react',
    emptyOutDir: false,
    lib: { entry: entries('react'), formats: ['es'] },
    rolldownOptions: {
      external: ['react', 'react-dom', /^react\//],
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '_chunks/[name]-[hash].js',
        // Every component uses hooks: mark them as client components for React
        // Server Components (Next.js…). Source directives don't survive
        // bundling, so it's added to every output file.
        banner: "'use client'",
      },
    },
  },
})
