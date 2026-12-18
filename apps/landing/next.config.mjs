/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Standalone output for Docker. Use 'export' for plain static hosting.
  output: 'standalone',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
