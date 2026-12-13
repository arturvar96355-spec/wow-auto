import type { NextConfig } from 'next';

// Для GitHub Pages: NEXT_PUBLIC_BASE_PATH=/<имя-репозитория> npm run build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default config;
