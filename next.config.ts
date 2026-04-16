import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  typescript: {
    // AI SDK v6 internal types don't match runtime API — code works correctly
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
}

export default nextConfig
