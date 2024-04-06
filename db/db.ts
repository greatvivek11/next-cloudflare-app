import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';
import { getEnvValue } from '@/lib/env';

const client = createClient({
  url: getEnvValue('TURSO_CONNECTION_URL') ?? '',
  authToken: getEnvValue('TURSO_AUTH_TOKEN')?? '',
});

export const db = drizzle(client, { schema });