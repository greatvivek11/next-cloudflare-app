# Setup Environment variables & secrets

### Initial setup
- Remove `example` from `.env.local.example` and populate with your own secrets and vars.
- 
## env Variables
1. github env variables are exposed under `${{vars}}` in workflow.

## env Secrets
1. github secrets are exposed under `${{secrets}}` workflow.

## How does env vars work in this application?
- When you raise a PR, the GH CI action runs which runs the command `npm run env` to setup env vars and secrets from Github repo to `.env` file.
- This is **necessary** as in this app, env vars(& secrets) are bundled with the build during compilation. 

Code push --> PR --> GH CI --> Create .env --> Read env keys from `next.config.js` and populate them in `.env` -> `npm run build` --> Binds env vars from `.env` to `next.config.js` env vars.

- Hence, its a must if you add any env vars in your `.env.local`, you **MUST** simultaneously add them in your `next.config.js`.
- This setup allows to dynamically load the configurations from Github repo action's <u>secrets</u> into App without the need to modify the CI pipeline.

### DONT's
1. **DO NOT** create and commit a `.env` file as its dynamically generated in CI on the fly and bundled with app. It's already gitignored. Not a best practice to expose it to repo.
