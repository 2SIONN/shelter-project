/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: { allowedOrigins: ['@/*'] }
  },
  images: { remotePatterns: [{ protocol: 'https', hostname: 'picsum.photos' }] }
};
module.exports = nextConfig;
