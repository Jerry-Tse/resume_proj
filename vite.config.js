// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path' // 引入 path 模組

export default defineConfig({
  plugins: [react()],
  base: '/resume_proj/', // 確保這個符合您的 repo 名稱
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    open: true
  },
  // ... 您其他的 build 設定可以保留
})