/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep development output separate from production builds.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
}

export default nextConfig
