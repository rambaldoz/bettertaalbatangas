import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    // Versions the /locales URLs (see src/i18n.ts). Vercel sets the commit SHA.
    __BUILD_ID__: JSON.stringify(
      process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 8) || Date.now().toString(36)
    ),
  },
  assetsInclude: ['**/*.md'],
});
