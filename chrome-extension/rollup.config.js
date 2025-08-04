import commonjs from '@rollup/plugin-commonjs'
import copy from 'rollup-plugin-copy'
import resolve from '@rollup/plugin-node-resolve'
import typescript from '@rollup/plugin-typescript'

const entries = [
  'src/background.ts',
  'src/runtime.ts',
  'src/adapter.ts',
]

const dest = 'yapi-x-chrome-extension'

export default args => (
  entries.map(entry => {
    /** @type {import('rollup').RollupOptions} */
    const config = {
      input: entry,
      output: {
        dir: dest,
        format: 'iife',
        globals: {
          chrome: 'chrome'
        }
      },
      external: ['chrome'],
      treeshake: {
        moduleSideEffects: false,
        unknownGlobalSideEffects: false,
      },
      plugins: [
        resolve({
          extensions: ['.ts', '.js', '.json'],
        }),
        commonjs(),
        typescript({
          tsconfig: './tsconfig.json',
        }),
        copy({
          targets: [
            {
              src: ['src/**/*', '!**/*.ts'],
              dest: dest,
            },
          ],
        }),
      ],
    }
    return config
  })
)
