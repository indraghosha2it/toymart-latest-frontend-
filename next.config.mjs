/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  /* config options here */
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ibb.co.com' },
      { protocol: 'https', hostname: 'i.ibb.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
    unoptimized: true,
  },
   trailingSlash: true,
};

export default nextConfig;

