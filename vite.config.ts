import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        background: resolve(__dirname, 'background/index.html'),
        talkAllTogetherNow: resolve(__dirname, 'talks/all-together-now/index.html'),
      },
    },
  },
})
