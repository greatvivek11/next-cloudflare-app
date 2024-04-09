// Test command -  npm run env vars={} secrets="{\"TURSO_CONNECTION_URL_DEV\":\"jnsdnk\", \"TURSO_AUTH_TOKEN_DEV\":\"nnvksdnkvsndklv\"}" base_ref=development ref_name=development

// The EnvValues interface defines an object where the keys are strings and the values are also strings.
export interface EnvValues {
  [key: string]: string;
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
 * command line arguments object.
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
export default function createENV(
  args: { [key: string]: string },
  nextConfig: { [key: string]: string | { [key: string]: string } }
): void {
  const missingKeys = ['vars', 'secrets', 'base_ref', 'ref_name'].filter((key) => !(key in args));
  if (missingKeys.length > 0) {
    throw new Error(
      `Required configurations not passed from command npm run env. Missing keys are: ${missingKeys.join(', ')}`
    );
  }
  const parsedVars = JSON.parse(args.vars) as EnvValues;
  const parsedSecrets = JSON.parse(args.secrets) as EnvValues;

  const missingSecrets = Object.keys(parsedSecrets).filter(
    (k) => !Object.keys(nextConfig.env).includes(k.replace(`_${env.ENV}`, ''))
  );
  if (missingSecrets.length > 0) {
    throw new Error(`Missing Github secrets in next.config.js: ${missingSecrets.join(', ')}`);
  }

  /* Comment unnecessary code if not needed.
    const missingVars = Object.keys(parsedVars).filter(
      (k) => !Object.keys(nextConfig.env).includes(k.replace(`_${env.ENV}`, ''))
    );
    if (missingVars.length > 0) {
      throw new Error(`Missing Github vars in next.config.js: ${missingVars.join(', ')}`);
    }
  */

  const env: EnvValues = {};

  if (args.base_ref === 'development' || args.ref_name === 'development') {
    env.ENV = EnvKey.DEV;
  } else if (args.base_ref === 'preview' || args.ref_name === 'preview') {
    env.ENV = EnvKey.PREVIEW;
  } else if (args.ref_name === 'main') {
    env.ENV = EnvKey.PROD;
  }
  env.VERSION = require('./../package.json').version;

  for (const key of Object.keys(parsedSecrets)) {
    if (key.includes(`_${env.ENV}`)) {
      env[key.replace(`_${env.ENV}`, '')] = parsedSecrets[key];
    }
  }

  for (const key of Object.keys(parsedVars)) {
    if (key.includes(`_${env.ENV}`)) {
      env[key.replace(`_${env.ENV}`, '')] = parsedVars[key];
    }
  }

  for (const key of Object.keys(nextConfig.env)) {
    if (args[key]) {
      env[key] = args[key];
    }
  }

  const envContent = Object.keys(env)
    .map((key) => `${key}=${env[key]}`)
    .join('\n');
  require('node:fs').writeFileSync('./.env', envContent);
}

const args = process.argv.slice(2).reduce((acc: EnvValues, arg) => {
  const [key, value] = arg.split('=');
  acc[key] = value;
  return acc;
}, {});
createENV(args, require('../next.config.js'));
