import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve} from 'path'
import {dependencies, devDependencies} from './package.json'

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'Dnk-lib',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react/jsx-runtime', ...Object.keys(dependencies), ...Object.keys(devDependencies)],
    },
    sourcemap: true,
    target: 'esnext',
  },
})
