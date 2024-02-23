import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import json from '@rollup/plugin-json';
import terser from '@rollup/plugin-terser';

export default {
  input: 'src/Siren.ts',
  output: {
    file: 'dist/siren-js-sdk.js',
    format: 'esm',
    name: 'siren-js-sdk',
    sourcemap: true
  },
  plugins: [
    typescript(),
    resolve(),
    commonjs(),
    json(),
    typescript({
      tsconfig: './tsconfig.json',
      declaration: true,
      sourceMap: true
    }),
    terser(),
  ]
};
