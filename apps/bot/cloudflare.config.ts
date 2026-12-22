import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'stockwan-bot',
    compatibilityDate: '2026-12-21',
    entrypoint: './src/worker.ts',
    env: {
      LINE_CHANNEL_SECRET: bindings.secret(),
      LINE_CHANNEL_ACCESS_TOKEN: bindings.secret(),
    },
  },
})
