import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  base: './',
})


// import { fileURLToPath, URL } from 'node:url'

// import { defineConfig } from 'vite'
// import vue from '@vitejs/plugin-vue'
// import vueDevTools from 'vite-plugin-vue-devtools'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     vue(),
//     vueDevTools(),
//   ],
//   resolve: {
//     alias: {
//       '@': fileURLToPath(new URL('./src', import.meta.url))
//     },
//   },
//   base: './',
//   server: {
//     host: '0.0.0.0',
//     port: 3000,
//     strictPort: true,
//     hmr: {
//       clientPort: 443
//     },
//     // Add this to allow your ngrok domain
//     allowedHosts: [
//       'f02c-2405-201-403f-9a63-e715-188-7cf-63a4.ngrok-free.app',
//       // You can use a wildcard to allow all ngrok domains
//       // '*.ngrok-free.app'
//     ]
//   }
// })
