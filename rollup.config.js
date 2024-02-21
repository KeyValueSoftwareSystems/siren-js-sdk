import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import json from '@rollup/plugin-json';
import serve from 'rollup-plugin-serve';
import livereload from 'rollup-plugin-livereload';
import terser from '@rollup/plugin-terser';

export default {
  input: 'src/SirenWeb.ts',
  output: {
    file: 'dist/siren-web-sdk.js',
    format: 'umd',
    name: 'siren-web-sdk',
    sourcemap: true
  },
  plugins: [
    typescript(),
    resolve(),
    commonjs(),
    json(),
    serve({
      contentBase: 'dist',
      port: 3100
    }),
    livereload({
      watch: 'src/'
    }),
    typescript({
      tsconfig: './tsconfig.json',
      declaration: true,
      sourceMap: true
    }),
    terser()
  ]
};
