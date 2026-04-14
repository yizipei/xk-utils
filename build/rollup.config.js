const path = require('path');

const commonjs = require('@rollup/plugin-commonjs');
const resolve = require('@rollup/plugin-node-resolve').default;
const typescript = require('@rollup/plugin-typescript');
const postcss = require('rollup-plugin-postcss');

const root = path.resolve(__dirname, '..');
const input = {
  index: path.resolve(root, 'src/index.ts'),
  'vant/index': path.resolve(root, 'src/vant/index.ts'),
  'element/index': path.resolve(root, 'src/element/index.ts')
};

const externalPackages = ['vue', 'moment', 'vant', 'element-ui', 'lodash'];

const isExternal = (id) =>
  externalPackages.some((pkgName) => id === pkgName || id.startsWith(`${pkgName}/`));

module.exports = {
  input,
  output: [
    {
      dir: path.resolve(root, 'dist'),
      format: 'esm',
      sourcemap: true,
      entryFileNames: '[name].mjs',
      chunkFileNames: 'shared/[name]-[hash].mjs'
    },
    {
      dir: path.resolve(root, 'dist'),
      format: 'cjs',
      sourcemap: true,
      exports: 'named',
      entryFileNames: '[name].js',
      chunkFileNames: 'shared/[name]-[hash].js'
    }
  ],
  external: isExternal,
  plugins: [
    resolve({
      extensions: ['.js', '.ts', '.json']
    }),
    typescript({
      tsconfig: path.resolve(root, 'tsconfig.bundle.json')
    }),
    postcss({
      inject: true,
      minimize: false
    }),
    commonjs()
  ]
};
