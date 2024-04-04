# CI/CD
Using Github Actions for CI (build CF Pages/Next app) & CD (CF Pages)

## Actions
1. Deploy - Build & Deploy
2. DB - Migrations & Seed data (DEV, PREVIEW)
3. Scan - SAST using Snyk
4. Versioning - reading from package.json and auto-increment using a GhAC.

## CI
1. **Build** - includes linting (biome) & typescript check (tsc)
2. **Test** - TBD
3. **Code Coverage** - TBD


## CD
1. Use command ``npx wrangler pages deploy <BUILD_PATH> --project-name <PROJECT_NAME> --branch <BRANCH_NAME>``.
2. For NextJS `BUILD_PATH` is `.vercel/output/static`.
3. If `BRANCH_NAME` is not provided, default deployment mode is **PRODUCTION** else **PREVIEW**.
4. <i>Deploys to production environment.</i> - `npx wrangler pages deploy .vercel/output/static --project-name next-cloudflare-app`.
5. <i>Deploys to preview environment.</i> - `npx wrangler pages deploy .vercel/output/static --project-name next-cloudflare-app --branch feature/xyz`.


## Release Strategy

   | Branch      | ENV                                                           |
   | ----------- | ------------------------------------------------------------- |
   | main        | [PROD](https://next-cloudflare-app-d04.pages.dev/)            |
   | preview     | [PREVIEW](https://preview.next-cloudflare-app-d04.pages.dev/)     |
   | development | [DEV](https://development.next-cloudflare-app-d04.pages.dev/) |

## Environments
| CF Env  | Turso DB     |
| ------- | ------------ |
| PROD    | prod         |
| PREVIEW | dev, preview |

- All non-main branches deploy to `PREVIEW` env in CF.
- Each branch(non-main) has its own unique url based on branch-name.

## Branch Strategy
1. `main` - only stable commits. No direct push. [Branch protection rules]
2. `preview` - alpha, beta releases. No direct push. [Branch protection rules]
3. `development` - stable branch. No direct push. [Branch protection rules]
4. `feature/*` - forked from development branch.
5. `release/free` - free tier stable version
6. `release/pro` - pro tier stable version
7. `release/pro+` - pro+ tier stable version

## Deployment Order

DEV --> PREVIEW --> PROD

## Feature Development Order

1. `development` forked from `main`.
2. `release/*` forked from `development`.
3. `feature/*` forked from `release/*`.
4. PR raised against `release/**` to test functionality in **DEV**.
5. Stablized `feature/*` branch merged to `development` and `release/*`.
6. `release/*` branch merged to preview for **PREVIEW** env users.
7. Any bugs reported by (authorized) users are fixed on `release/**` and merged back to `release/**` post fixes.
8. Stable `release/**` branch is merged back to `development`.
9. `development` branch consists of **ALL** code.[**stable**]
10. Future <u>release specific feature development</u> can be done on corresponding release branch.