import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    // The agent stack (openloops, MongoDB drivers, the in-memory server) runs in Node only and is
    // loaded at request time, never bundled into the browser.
    serverExternalPackages: ['openloops', 'nanosaas', 'mongodb', 'mongodb-memory-server-core', 'openloops-appstore'],
    turbopack: { root: __dirname },
}

export default nextConfig
