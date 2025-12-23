import { defineConfig } from 'vite';

// Vite配置
export default defineConfig({
  // 开发服务器配置
  server: {
    port: 5173,
    open: true,
  },

  // 构建配置
  build: {
    outDir: 'dist',
    sourcemap: true,
    minify: 'terser',
  },
});
