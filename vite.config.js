
// import tailwindcss from '@tailwindcss/vite'

// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [tailwindcss(),react()],
//   server: {
//     host: true,
//     port: 3000,
//     open: true
//   },
//   build: {
//     outDir: 'dist',
//     sourcemap: true
//   },
//   define: {
//     global: 'globalThis',
//   }
// })
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    host: true,
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8081',  // 👈 Your Spring Boot backend
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  },
  define: {
    // Make sure these are defined to avoid runtime errors
    global: 'globalThis',
  }
})
