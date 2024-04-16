import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';
import { env as GlobalEnv } from '@/next.config';

const client = createClient({
  url: GlobalEnv.TURSO_CONNECTION_URL,
  authToken: GlobalEnv.TURSO_AUTH_TOKEN
});

export const db = drizzle(client, { schema });
