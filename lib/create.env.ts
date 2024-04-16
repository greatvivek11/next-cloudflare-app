// Test command -  npx tsx lib/create.env.ts secrets: "{\n' +'  CLOUDFLARE_ACCOUNT_ID: ***,\n' +'  SNYK_TOKEN: ***,\n' +'  CLOUDFLARE_API_TOKEN: ***,\n' +'  TURSO_AUTH_TOKEN_DEV: ***' +'  github_token: ***,\n' +'  TURSO_AUTH_TOKEN_PROD: ***' +'}",base_ref: 'development',ref_name: '14/merge',repo_owner: 'greatvivek11'

import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

// The KVPair interface defines an object where the keys are strings and the values are also strings.
export type KVPair = {
  [key: string]: string | KVPair;
} & object;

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

const appVersion = require('../package.json').version;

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
 * @param {KVPair} args The command line arguments to be used as environment variables.
 * @param {KVPair} nextConfig The Next.js configuration object.
 * @returns {void}
 */
export default function createENV(args: KVPair, nextConfig: KVPair): void {
  /**
   * Validate the command line arguments and the Next.js configuration object to make
   * sure that the required keys are present and the environment variables passed
   * from the command line are not null.
   */
  const { ENV, parsedSecrets } = validateArgs(args, nextConfig);

  /**
   * Create an object of environment variables based on the values passed in the
   * command line arguments object. Add the version of the application from the
   * `package.json` file to the environment variables.
   */
  const envContent = createEnvConfig(ENV, nextConfig, args, parsedSecrets);

  console.log(envContent);
  /**
   * Write the environment variables to a file called `.env` in the project root
   * directory.
   */
  if (process.env.NODE_ENV !== 'test') writeFileSync('./.env', envContent);
}

/**
 * Create an object of environment variables based on the values passed in the
 * command line arguments object and the secrets defined in the `next.config.js` file.
 * Add the version of the application from the `package.json` file to the environment
 * variables.
 *
 * @param {EnvKey} ENV The environment key defined in the command line arguments.
 * @param {KVPair} nextConfig The Next.js configuration object.
 * @param {KVPair} args The command line arguments to be used as environment variables.
 * @param {KVPair} parsedSecrets The secrets defined in the `next.config.js` file.
 * @returns {string} A string of environment variables in the format of `key=value`
 *    separated by newlines.
 */
function createEnvConfig(ENV: EnvKey, nextConfig: KVPair, args: KVPair, parsedSecrets: KVPair): string {
  // Create an object of environment variables based on the values passed in the
  // command line arguments object. Add the version of the application from the
  // `package.json` file to the environment variables.

  const env: KVPair = {
    // The environment key defined in the command line arguments.
    ENV: ENV,
    // The version of the application from the `package.json` file.
    VERSION: appVersion,
  };

  /**
   * Add the environment variables from the `next.config.js` file to the environment
   * variables.
   */
  for (const key of Object.keys(nextConfig.env as KVPair)) {
    // If the environment variable is defined in the command line arguments, use
    // that value. Otherwise, if the key is `TURSO_CONNECTION_URL`, create a Turso
    // SQL connection URL based on the environment key and the repository owner
    // defined in the command line arguments.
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
    // If the key includes the environment key, add the secret to the environment variables.
    if (key.includes(`_${env.ENV}`)) {
      env[key.replace(`_${env.ENV}`, '')] = parsedSecrets[key] ?? '';
    }
  }

  // Create an environment variables file (`.env`) based on the environment
  // variables passed in the command line arguments object and the secrets
  // defined in `next.config.js`. The file will be saved in the root of the
  // project.
  const envContent = Object.keys(env)
    .map((key) => `${key}=${env[key]}`)
    .join('\n');

  return envContent;
}

/**
 * Validate the command line arguments passed to the `npm run env` script.
 *
 * @param {KVPair} args The command line arguments object passed to the `npm
 *    run env` script.
 * @param {KVPair} nextConfig The Next.js configuration object.
 * @returns {object} An object containing the `ENV` key and the `parsedSecrets`
 *    key. The `ENV` key is the environment key defined in the command line
 *    arguments while the `parsedSecrets` key is an object where the keys are the
 *    secret names and the values are the secret values passed in the command
 *    line arguments.
 */
function validateArgs(args: KVPair, nextConfig: KVPair): { ENV: EnvKey; parsedSecrets: KVPair } {
  /**
   * Check if the required keys for creating the environment variables are present
   * in the command line arguments object. If any of them are missing, throw an
   * error.
   */
  const missingKeys = ['secrets', 'base_ref', 'ref_name', 'repo_owner'].filter((key) => !(key in args));
  if (missingKeys.length > 0)
    throw new Error(
      `Required configurations not passed from command npm run build-env. Missing keys are: ${missingKeys.join(', ')}`
    );

  /**
   * Check if any of the environment variables passed from the command line arguments
   * is null. If any of them are null, throw an error.
   */
  const missingValues = ['secrets', 'ref_name', 'repo_owner'].filter((k) => args[k] === 'null');
  if (missingValues.length > 0)
    throw new Error(`Null values passed in command npm run build-env. Null values are: ${missingValues}`);

  // Parse ENV from commit type - PREVIEW, DEV, PROD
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
  const parsedSecrets = (args.secrets as string)
    .split('\n')
    .slice(1, -1)
    .map((s) => (s.includes(',') ? s.replace(',', '').trim() : s.trim()))
    .reduce((acc: KVPair, curr) => {
      const [key, value] = curr.split(':');
      if (key && value) acc[key] = value;
      return acc;
    }, {});

  /**
   * Check if any of the secrets passed in the command line arguments are not
   * defined in the `next.config.js` file. If any of them are not defined, throw an
   * error.
   */
  const missingSecrets = Object.keys(parsedSecrets)
    .map((ps) => ps.replace(`_${ENV}`, ''))
    .filter((ps, index, array) => array.indexOf(ps) === index)
    .filter((ps) => !Object.keys(nextConfig.env as KVPair).includes(ps));
  if (missingSecrets.length > 0) {
    console.error(`Missing Github secrets in next.config.js: ${missingSecrets.join(', ')}`);
    // Optionally throw an error if next.config.js doesn't match your GH secrets
  }

  return { ENV, parsedSecrets };
}

if (process.env.NODE_ENV === 'development') {
  const env = {} as KVPair;
  const file = readFileSync('.env.local', 'utf8');
  for (const line of file.split('\n')) {
    const [key, value] = line.split('=');
    if (key && value) {
      if (key === 'VERSION') env[key] = appVersion;
      else if (key === 'GIT_HASH') env[key] = randomUUID();
      else env[key] = value;
    }
  }

  const envContent = Object.keys(env)
    .map((key) => `${key}=${env[key]}`)
    .join('\n');

  writeFileSync('./.env.local', envContent);
} else if (process.env.NODE_ENV !== 'test') {
  /* NODE_ENV is 'undefined' by default in GH actions.*/
  console.log(process.env.NODE_ENV);
  const args = process.argv.slice(2).reduce((acc: KVPair, arg) => {
    const [key, value] = arg.split('=');
    if (key) acc[key] = value ?? 'null';
    return acc;
  }, {});

  // Create the environment variables file based on the command line arguments
  createENV(args, require('../next.config.js'));
}
