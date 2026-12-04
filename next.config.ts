import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL('https://dulces-petalos.jakala.es/images/**')],
  },
};

export default nextConfig;
