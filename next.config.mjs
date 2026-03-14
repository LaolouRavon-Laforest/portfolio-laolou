/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        port: '',
        pathname: '/LaolouRavon-Laforest/portfolio-content/main/images/**',
      },
    ],
  },
};

export default nextConfig;
