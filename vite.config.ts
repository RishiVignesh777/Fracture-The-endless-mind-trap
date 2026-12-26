import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const copyGameScript = () => ({
  name: 'copy-game-script',
  closeBundle() {
    const src = path.resolve(import.meta.dirname, 'script.js');
    const outDir = path.resolve(import.meta.dirname, 'dist');
    if (fs.existsSync(src)) {
      fs.mkdirSync(outDir, {recursive: true});
      fs.copyFileSync(src, path.join(outDir, 'script.js'));
    }
  },
});

export default defineConfig(() => {
  return {
    base: '/Fracture-The-endless-mind-trap/',
    plugins: [react(), tailwindcss(), copyGameScript()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
