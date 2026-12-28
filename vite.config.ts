import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // 相對路徑：放在網站任何子目錄都可以運行。
  base: './',
  plugins: [react()],
  build: { target: ['es2020', 'safari15'], chunkSizeWarningLimit: 1500 },
  test: { include: ['tests/**/*.test.ts'] },
})
