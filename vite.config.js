import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: If your repo name changes, update `base` to match
export default defineConfig({
  plugins: [react()],
  base: '/gender-reveal-memory-game/',
})
