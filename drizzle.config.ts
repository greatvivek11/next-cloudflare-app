import 'dotenv/config';
import type { Config } from 'drizzle-kit';
import { env as GlobalEnv } from '@/next.config';

export default {
  schema: './src/db/schema.ts',
  out: './migrations',
  driver: 'turso',
  dbCredentials: {
    url: GlobalEnv.TURSO_CONNECTION_URL,
    authToken: GlobalEnv.TURSO_AUTH_TOKEN,
  },
} satisfies Config;
