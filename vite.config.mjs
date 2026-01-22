import { getRenderBuiltUrl } from './src/renderBuiltUrl.js';
import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const federatedModuleName = 'my-app';
const basePath = '/my-app';

// This is what users want to do - use getRenderBuiltUrl for dynamic remote URLs
// But it breaks with @module-federation/vite@1.9.5 because the plugin
// calls renderBuiltUrl(file) without passing the required options parameter
const renderBuiltUrl = getRenderBuiltUrl({
  basePath: `${basePath}/`,
  federatedModuleName,
});

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: federatedModuleName,
      manifest: true,
      exposes: {
        './App': './src/App.jsx',
      },
    }),
  ],
  build: {
    outDir: 'dist',
  },
  base: basePath,
  // The bug: renderBuiltUrl is called with only (file) instead of (file, { type })
  experimental: {
    renderBuiltUrl,
  },
});
