import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Em deploy GitHub Pages, defina VITE_BASE="/nome-do-repo/" antes do build
// Ex: VITE_BASE="/sons-of-gods/" npm run build
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  server: { port: 5173, host: true },
});
