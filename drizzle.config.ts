import 'dotenv/config';
import type { Config } from 'drizzle-kit';
import { getEnvValue } from './lib/env';

export default {
  schema: './src/db/schema.ts',
  out: './migrations',
  driver: 'turso',
  dbCredentials: {
    url: getEnvValue('TURSO_CONNECTION_URL') ?? '',
    authToken: getEnvValue('TURSO_AUTH_TOKEN')?? '',
  },
} satisfies Config;