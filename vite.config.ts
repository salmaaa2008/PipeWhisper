import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: must match your GitHub repo name EXACTLY (case-sensitive)
const REPO_NAME = 'PipeWhisper'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? `/${REPO_NAME}/` : '/',
}))
