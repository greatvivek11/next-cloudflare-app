// @ts-nocheck
module.exports = {
  env: {
    ENV: process.env.ENV || '',
    VERSION: process.env.VERSION || '',
    TURSO_CONNECTION_URL: process.env.TURSO_CONNECTION_URL || '',
    TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN || '',
    ANALYZE: process.env.ANALYZE || '',
  },
  generateBuildId: () => process.env.GIT_HASH || '',
};
