interface IENV {
  ENV: string;
  VERSION: string;
  TURSO_CONNECTION_URL: string;
  TURSO_AUTH_TOKEN: string;
  ANALYZE: string;
}

const GlobalEnv = {
  ENV: process.env.ENV || 'DEV',
  VERSION: process.env.VERSION || '0.0.0',
  TURSO_CONNECTION_URL: process.env.TURSO_CONNECTION_URL || '',
  TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN || '',
  ANALYZE: process.env.ANALYZE === 'true' ? 'true' : 'false',
} satisfies IENV;

export default GlobalEnv;
