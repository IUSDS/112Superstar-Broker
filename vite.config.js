import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  build: {
    // The prerender step reads the manifest to preload each page's own chunk.
    manifest: true,
    // Fonts must stay separate files so they can be preloaded and cached.
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
  },
})
