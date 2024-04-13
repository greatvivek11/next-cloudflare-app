import createENV from '@/lib/create.env';

describe('createENV function', () => {
  it('should create environment variables when all required keys are present', () => {
    const args = {
      vars: 'value',
      secrets: '{\"TURSO_AUTH_TOKEN_DEV\": \"*\**\",\"CLOUDFLARE_API_TOKEN\": \"***\",\"CLOUDFLARE_ACCOUNT_ID\": \"***\"}',
      base_ref: 'development',
      ref_name: 'development',
      repo_owner: 'user',
    };
    const nextConfig = {
      env: {
        TURSO_CONNECTION_URL: 'connection_url',
        TURSO_AUTH_TOKEN: 'auth_token',
      },
    };

    expect(() => createENV(args, nextConfig)).not.toThrow();
  });

  it('should throw an error when some required keys are missing', () => {
    const args = {
      vars: 'value',
      secrets: 'key:value',
      ref_name: 'development',
      repo_owner: 'user',
    };
    const nextConfig = {
      env: {
        TURSO_CONNECTION_URL: 'connection_url',
        TURSO_AUTH_TOKEN: 'auth_token',
      },
    };

    expect(() => createENV(args, nextConfig)).toThrow();
  });

  it('should throw an error when any of the environment variables passed are null', () => {
    const args = {
      vars: 'value',
      secrets: 'null:value',
      base_ref: 'development',
      ref_name: 'development',
    };
    const nextConfig = {
      env: {
        TURSO_CONNECTION_URL: 'connection_url',
        TURSO_AUTH_TOKEN: 'auth_token',
      },
    };

    expect(() => createENV(args, nextConfig)).toThrow();
  });
});