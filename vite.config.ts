import { createRequire } from 'node:module'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

function yamlPlugin(): Plugin {
  const req = createRequire(import.meta.url)
  let yaml: { load: (input: string, opts?: { filename?: string }) => unknown }
  try {
    yaml = req('js-yaml')
  } catch {
    const eslintReq = createRequire(req.resolve('eslint/package.json'))
    const eslintrcReq = createRequire(
      eslintReq.resolve('@eslint/eslintrc/package.json'),
    )
    yaml = eslintrcReq('js-yaml')
  }

  return {
    name: 'vite-plugin-yaml',
    transform(code, id) {
      const cleanId = id.split('?')[0]
      if (!cleanId.endsWith('.yml') && !cleanId.endsWith('.yaml')) {
        return null
      }
      if (id.includes('?raw') || id.includes('?url')) {
        return null
      }
      const parsed = yaml.load(code, { filename: cleanId })
      return {
        code: `export default ${JSON.stringify(parsed, null, 2)};`,
        map: { mappings: '' },
      }
    },
  }
}

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    yamlPlugin(),
    devtools(),
    nitro({ rollupConfig: { external: [/^@sentry\//] } }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
