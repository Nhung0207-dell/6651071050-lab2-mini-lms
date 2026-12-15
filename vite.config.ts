import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Vercel/Netlify: base mặc định '/'.
// Nếu deploy GitHub Pages: đặt base: '/<ten-repo>/' và đổi BrowserRouter -> HashRouter trong main.tsx.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
})
