import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

const baseUiEsm = resolve('./node_modules/@jobtarget/base-ui/dist/esm')

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '/base-ui': baseUiEsm },
  },
  optimizeDeps: {
    exclude: ['@jobtarget/sourcer-components', '@jobtarget/base-ui'],
  },
})
