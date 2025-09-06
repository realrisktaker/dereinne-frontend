/** @type {import('next').NextConfig} */
const nextConfig = {
  // produce a standalone output so the Docker image can run from a small runtime
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
