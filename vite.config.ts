import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {include:['@react-three/drei/core/Grid.js','@react-three/drei/core/OrbitControls.js','@react-three/drei/web/Html.js']},
  test: { include: ['src/**/*.test.ts'] },
  server: { host: '127.0.0.1' },
})
