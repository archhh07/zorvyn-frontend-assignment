/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: 'build',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
