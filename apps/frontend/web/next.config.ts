import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  // Lets a second dev server run beside the first without sharing build output.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Shared request/response contracts (plain TypeScript source) are compiled with the app.
  transpilePackages: ['@saudaro/api-contracts'],
};

export default config;
