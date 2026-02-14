import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from "@originjs/vite-plugin-federation"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), federation({
    name: 'shellApp',
    remotes: {
      flightApp: 'http://localhost:3001/assets/remoteEntry.js',
      trainsApp: 'http://localhost:3003/assets/remoteEntry.js',
    },
    shared: ["react", "react-dom", "react-router-dom"]
  })],
  server: {
    port: 3000,
    cors: true,
    strictPort: true,
  },
  preview: {
    port: 3000,
    cors: true,
    strictPort: true,
  },
})
