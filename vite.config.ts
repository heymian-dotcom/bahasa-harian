import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { serviceWorker } from './scripts/sw-plugin.ts'

export default defineConfig({
  // 相對路徑：放在網站任何子目錄都可以運行。
  base: './',
  plugins: [react(), serviceWorker()],
  build: { target: ['es2020', 'safari15'], chunkSizeWarningLimit: 2500 },
  test: { include: ['tests/**/*.test.ts'] },
})
