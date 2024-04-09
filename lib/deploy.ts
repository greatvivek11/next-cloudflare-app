//Test command --> "deploy": "npx tsx lib/deploy.ts base_ref=development head_ref=feature/ui ref_name=feature/ui sha=2y3r892yr382y3 message=Deploying... | /bin/bash ",

import { exec } from 'node:child_process';
import type { EnvValues } from './create.env';

/**
 * Generates the deployment command and executes it.
 *
 * The deployment command is constructed by using the `wrangler pages deploy` command,
 * passing in the relevant parameters required for the deployment.
 *
 * The command is executed using `child_process.exec` and the output is logged to the console.
 * If there is an error during the execution of the command, it is logged along with the error.
 * If the command executes successfully, the output is logged.
 *
 * @param env The environment variables passed in from the user's command line.
 */
const generateDeployCommand = ({ baseRef, refName, sha, message }: EnvValues): void => {
  // If the ref name starts with feature/, release/ or fix/, we use the base ref (the base branch)
  // as the branch name. Otherwise, we use the ref name as is.
  const branch = baseRef && ['feature/', 'release/', 'fix/'].includes(refName) ? baseRef : refName;

  // The deployment command uses the `wrangler pages deploy` command to deploy the static assets to Cloudflare Pages.
  const deploymentCommand = `npx wrangler pages deploy .vercel/output/static --project-name next-cloudflare-app --branch ${branch} --commit-hash ${sha} --commit-message "${message}"`;

  // Log the deployment command to the console for visibility.
  console.log(deploymentCommand);

  exec(deploymentCommand, (error, stdout, stderr) => {
    if (error) {
      console.error(`Deployment ERROR: ${error}`);
      return;
    }
    console.log(`Deployment SUCCESS: ${stdout}`);
  });
};


const args = process.argv.slice(2).reduce((acc: EnvValues, arg) => {
  const [key, value] = arg.split('=');
  acc[key] = value;
  return acc;
}, {});
generateDeployCommand(args);
