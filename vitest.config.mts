import { defineConfig } from 'vitest/config'
import path from 'node:path'

export default defineConfig({
    resolve: { alias: { '@': import.meta.dirname, 'server-only': path.resolve(import.meta.dirname, 'test/server-only-stub.ts') } },
    test: { include: ['test/**/*.test.ts'], environment: 'node' },
})
