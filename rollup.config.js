import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import json from '@rollup/plugin-json';
import terser from '@rollup/plugin-terser';
import babel from '@rollup/plugin-babel';

export default {
  input: 'src/Siren.ts',
  output: [{
    file: 'dist/esm/siren-js-esm-sdk.js',
    format: 'esm',
    name: 'test_notification',
    sourcemap: false
  },
  {
    file: 'dist/umd/siren-js-umd-sdk.js',
    format: 'umd',
    name: 'test_notification',
    sourcemap: false
  }
  ],
  plugins: [
    typescript(),
    resolve(),
    commonjs(),
    json(),
    typescript({
      tsconfig: './tsconfig.json',
      declaration: true,
      sourceMap: false
    }),
    babel(),
    terser(),
   
  ]
};
