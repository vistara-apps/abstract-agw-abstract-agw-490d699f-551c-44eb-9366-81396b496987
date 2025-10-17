/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // During development we'll check types
    // But we'll allow production builds to succeed even with errors
    ignoreBuildErrors: true,
  },
  eslint: {
    // During development we'll check ESLint
    // But we'll allow production builds to succeed even with errors
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;