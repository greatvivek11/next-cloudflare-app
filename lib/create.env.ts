// Test command -  npm run env secrets="{\"github_token\": \"***\",\"SNYK_TOKEN\": \"***\",\"CLOUDFLARE_API_TOKEN\": \"***\",\"TURSO_AUTH_TOKEN_DEV\": \"***\",\"CLOUDFLARE_ACCOUNT_ID\": \"***\"}" base_ref=development ref_name=14/merge repo_owner=John
const appVersion = require('../package.json').version;

// The EnvValues interface defines an object where the keys are strings and the values are also strings.
export interface EnvValues {
  [key: string]: string | EnvValues;
}

export enum EnvKey {
  VARS = 'vars',
  SECRETS = 'secrets',
  BASE_REF = 'base_ref',
  REF_NAME = 'ref_name',
  ENV = 'env',
  VERSION = 'version',
  TURSO_CONNECTION_URL = 'TURSO_CONNECTION_URL',
  TURSO_AUTH_TOKEN = 'TURSO_AUTH_TOKEN',
  DEV = 'DEV',
  PROD = 'PROD',
  PREVIEW = 'PREVIEW',
}
/**
 * Creates environment variables based on command line arguments and configuration files.
 *
 * This function expects an object as an argument where the keys are strings and the
 * values are also strings. This object is usually the result of parsing the command line
 * arguments from the `process.argv` array.
 *
 * The function also expects a Next.js configuration object as an argument. The
 * configuration object is usually imported from the `next.config.js` file.
 *
 * The function will throw an error if any of the required keys are missing from the
 * command line arguments object. It will also throw an error if any of the
 * environment variables passed from the command line arguments are null.
 *
 * The function will then create an object of environment variables based on the
 * values passed in the command line arguments object. The function will also read
 * the `package.json` file to get the version of the application and add it to the
 * environment variables.
 *
 * The function will then read the `next.config.js` file and get the secrets and
 * environment variables defined there. The function will throw an error if any of
 * the secrets defined in the command line arguments are not defined in the
 * `next.config.js` file.
 *
 * The function will then combine the environment variables from the command line
 * arguments, `package.json` and `next.config.js` and write them to a file called
 * `.env` in the project root directory.
 *
 * @param args The command line arguments to be used as environment variables.
 * @param nextConfig The Next.js configuration object.
 * @return {void}
 */
export default function createENV(args: EnvValues, nextConfig: EnvValues): void {
  /**
   * Check if the required keys for creating the environment variables are present
   * in the command line arguments object.
   */
  const missingKeys = ['secrets', 'base_ref', 'ref_name', 'repo_owner'].filter((key) => !(key in args));
  if (missingKeys.length > 0) {
    throw new Error(
      `Required configurations not passed from command npm run env. Missing keys are: ${missingKeys.join(', ')}`
    );
  }

  /**
   * Check if any of the environment variables passed from the command line arguments
   * is null. If any of them are null, throw an error.
   */
  if (Object.values(args).some((k) => k === 'null')) {
    throw new Error(
      `Null values passed in command npm run env. Null keys are: ${Object.keys(args)
        .filter((k) => args[k] === 'null')
        .join(', ')}`
    );
  }

  // Check if there are any secrets passed in the command line arguments that are not
  // defined in the `next.config.js` file. If there are, throw an error.
  const ENV =
    args.ref_name === 'main'
      ? EnvKey.PROD
      : args.base_ref === 'preview' || args.ref_name === 'preview'
        ? EnvKey.PREVIEW
        : EnvKey.DEV;

  /**
   * Parse the secrets passed in the command line arguments and convert them into
   * an object where the keys are the secret names and the values are the secret
   * values.
   */
  const parsedSecrets = args.secrets
    .toString()
    .slice(1, -1)
    .split(',')
    .map((k) => k.trim())
    .reduce((acc: EnvValues, arg: string) => {
      const [key, value] = arg.split(':');
      acc[key] = value;
      return acc;
    }, {} as EnvValues);

  /**
   * Check if any of the secrets passed in the command line arguments are not
   * defined in the `next.config.js` file. If any of them are not defined, throw an
   * error.
   */
  const missingSecrets = Object.keys(parsedSecrets)
    .map((ps) => ps.replace(`_${ENV}`, ''))
    .filter((ps, index, array) => array.indexOf(ps) === index)
    .filter((ps) => !Object.keys(nextConfig.env).includes(ps));
  if (missingSecrets.length > 0) {
    console.error(`Missing Github secrets in next.config.js: ${missingSecrets.join(', ')}`);
  }

  /**
   * Create an object of environment variables based on the values passed in the
   * command line arguments object. Add the version of the application from the
   * `package.json` file to the environment variables.
   */
  const env: EnvValues = {
    ENV: ENV,
    VERSION: appVersion,
  };

  /**
   * Add the environment variables from the `next.config.js` file to the environment
   * variables.
   */
  for (const key of Object.keys(nextConfig.env)) {
    if (args[key]) {
      env[key] = (args[key] as string) || '';
    } else if (key === 'TURSO_CONNECTION_URL') {
      env[key] = `libsql://${ENV.toLowerCase()}-${args.repo_owner}.turso.io`;
    }
  }

  /**
   * Add the secrets from the `next.config.js` file to the environment variables.
   * The function will only add the secrets if they are defined in the command line
   * arguments too.
   */
  for (const key of Object.keys(parsedSecrets)) {
    if (key.includes(`_${env.ENV}`)) {
      env[key.replace(`_${env.ENV}`, '')] = parsedSecrets[key];
    }
  }

  // Create an environment variables file (`.env`) based on the environment
  // variables passed in the command line arguments object and the secrets
  // defined in `next.config.js`. The file will be saved in the root of the
  // project.
  const envContent = Object.keys(env)
    .map((key) => `${key}=${env[key]}`)
    .join('\n');

  require('node:fs').writeFileSync('./.env', envContent);
}

if (process.env.NODE_ENV !== 'test') {
  const args = process.argv.slice(2).reduce((acc: EnvValues, arg) => {
    const [key, value] = arg.split('=');
    acc[key] = value;
    return acc;
  }, {});

  // Create the environment variables file based on the command line arguments
  createENV(args, require('../next.config.js'));
}
