import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import nextConfig from '../next.config.js';
import * as schema from './schema';

const client = createClient({
  url: nextConfig.env.TURSO_CONNECTION_URL ?? '',
  authToken: nextConfig.env.TURSO_AUTH_TOKEN ?? '',
});

export const db = drizzle(client, { schema });
