/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com',
      },
    ],
  },
};

export default nextConfig;
