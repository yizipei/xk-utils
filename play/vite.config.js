const path = require('path');

const vue2 = require('@vitejs/plugin-vue2');
const { defineConfig } = require('vite');

const projectRoot = path.resolve(__dirname, '..');

module.exports = defineConfig(({ mode }) => {
  const isVant = mode === 'vant';

  return {
    root: __dirname,
    cacheDir: path.resolve(__dirname, `.vite-${mode || 'default'}`),
    build: {
      outDir: 'dist',
      rollupOptions: {
        input: {
          vant: path.resolve(__dirname, 'vant.html'),
          element: path.resolve(__dirname, 'element.html')
        }
      }
    },
    plugins: [vue2()],
    optimizeDeps: {
      force: true
    },
    resolve: {
      alias: [
        {
          find: '@ziii/xk-utils/vant',
          replacement: path.resolve(projectRoot, 'src/vant/index.ts')
        },
        {
          find: '@ziii/xk-utils/element',
          replacement: path.resolve(projectRoot, 'src/element/index.ts')
        },
        {
          find: '@ziii/xk-utils',
          replacement: path.resolve(projectRoot, 'src/index.ts')
        },
        {
          find: '@play',
          replacement: path.resolve(__dirname, 'src')
        }
      ]
    },
    server: {
      host: '0.0.0.0',
      port: isVant ? 5173 : 5174
    }
  };
});
