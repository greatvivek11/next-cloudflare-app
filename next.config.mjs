// @ts-check
import { setupDevPlatform } from '@cloudflare/next-on-pages/next-dev';


if (process.env.NODE_ENV === 'development') {
  // Here we use the @cloudflare/next-on-pages next-dev module to allow us to use bindings during local development
  // (when running the application with `next dev`), for more information see:
  // https://github.com/cloudflare/next-on-pages/blob/5712c57ea7/internal-packages/next-dev/README.md
  await setupDevPlatform();
}

const withBundleAnalyzer = await import('@next/bundle-analyzer').then(({ default: withBundleAnalyzer }) =>
  withBundleAnalyzer({
    enabled: process.env.ANALYZE === 'true',
  })
);
/** @type {import('next').NextConfig} */
const nextConfig =
  process.env.NODE_ENV === 'development'
    ? withBundleAnalyzer({
        // @ts-ignore
        generateBuildId: async () => {
          // This could be anything, using the latest git hash
          return process.env.GIT_HASH;
        },
      })
    : {};

export default nextConfig;
