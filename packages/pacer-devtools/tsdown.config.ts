import solid from 'rolldown-plugin-solid'
import { defineConfig } from 'tsdown'

const makeSolid = (ssr = false) =>
  solid({ solid: { generate: ssr ? 'ssr' : 'dom' } })

// The DOM and SSR builds bundle the same modules into one outDir. Hash chunks by
// content, because tsdown's default module-id hash gives both the same filename.
const hash = 'content'

export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    format: ['esm'],
    target: 'es2022',
    sourcemap: false,
    outDir: 'dist',
    hash,
    fixedExtension: false,
    plugins: [makeSolid()],
    dts: true,
    clean: true,
  },
  {
    entry: { server: 'src/index.ts' },
    format: ['esm'],
    target: 'es2022',
    sourcemap: false,
    outDir: 'dist',
    hash,
    fixedExtension: false,
    plugins: [makeSolid(true)],
    dts: false,
    clean: false,
  },
  {
    entry: { 'production/index': 'src/production.ts' },
    format: ['esm'],
    target: 'es2022',
    sourcemap: false,
    outDir: 'dist',
    hash,
    fixedExtension: false,
    plugins: [makeSolid()],
    dts: true,
    clean: false,
  },
  {
    entry: { 'production/server': 'src/production.ts' },
    format: ['esm'],
    target: 'es2022',
    sourcemap: false,
    outDir: 'dist',
    hash,
    fixedExtension: false,
    plugins: [makeSolid(true)],
    dts: false,
    clean: false,
  },
])
