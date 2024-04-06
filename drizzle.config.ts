import 'dotenv/config';
import type { Config } from 'drizzle-kit';
import nextConfig from './next.config';

export default {
  schema: './src/db/schema.ts',
  out: './migrations',
  driver: 'turso',
  dbCredentials: {
   url: nextConfig.env.TURSO_CONNECTION_URL ?? '',
   authToken: nextConfig.env.TURSO_AUTH_TOKEN ?? '',
  },
} satisfies Config;