import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' lets the build run from any sub-folder of your hosting.
export default defineConfig({
  plugins: [react()],
  base: './',
});
