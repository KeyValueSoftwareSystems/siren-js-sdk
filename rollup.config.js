import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import json from '@rollup/plugin-json';
import terser from '@rollup/plugin-terser';
import babel from '@rollup/plugin-babel';
import dotenv from "dotenv";
import replace from 'rollup-plugin-replace'


dotenv.config()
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
    resolve(),
    commonjs(),
    json(),
    typescript({
      tsconfig: './tsconfig.json',
    }),
    babel(),
    terser(),
    replace({
      'process.env.API_DOMAIN': JSON.stringify(process?.env.API_DOMAIN)
    })
  ]
};
