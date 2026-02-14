/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config, { dev }) {
    if (dev) {
      // Disable Fast Refresh explicitly for development mode
      config.resolve.alias['react-refresh'] = false;
    }
    return config;
  },
};

export default nextConfig;
