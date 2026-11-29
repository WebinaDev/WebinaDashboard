import path from 'node:path'

import { mergeConfig } from 'vite'
import { defineConfig } from 'vitest/config'

import viteConfig from './vite.config'

const nodeModules = path.resolve(__dirname, 'node_modules')

/**
 * Module clients under ../Modules import the shared runtime packages as bare specifiers. The client
 * build marks those external and the dashboard serves them from the shared import map; in tests there
 * is no import map, so resolve them to the copies installed in client/node_modules.
 */
const sharedRuntimeAlias = [
  'react',
  'react/jsx-runtime',
  'react/jsx-dev-runtime',
  'react-dom',
  'react-dom/client',
  'react-router-dom',
  '@tanstack/query-core',
  '@tanstack/react-query',
  'i18next',
  'react-i18next',
  'sonner',
].map((pkg) => ({ find: new RegExp(`^${pkg.replace('/', '\\/')}$`), replacement: path.join(nodeModules, pkg) }))

export default mergeConfig(
  viteConfig,
  defineConfig({
    resolve: {
      alias: sharedRuntimeAlias,
    },
    // Module clients use the automatic JSX runtime; the client build gets this from its tsconfig.
    esbuild: {
      jsx: 'automatic',
      jsxImportSource: 'react',
    },
    test: {
      environment: 'jsdom',
    },
  }),
)
