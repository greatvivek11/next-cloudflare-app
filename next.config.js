module.exports = {
  env: {
    ENV: process.env.ENV || 'DEV',
    VERSION: process.env.VERSION || '0.0.0',
    TURSO_CONNECTION_URL: process.env.TURSO_CONNECTION_URL || '',
    TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN || '',
    ANALYZE: process.env.ANALYZE === 'true' ? 'true' : 'false',
  },
  generateBuildId: process.env.GIT_HASH,
};
