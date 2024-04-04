# CI/CD
Using Github Actions for CI (build CF Pages/Next app) & CD (CF Pages)

## Actions
1. Deploy - Build & Deploy
2. DB - Migrations & Seed data (DEV, PREVIEW)
3. Scan - SAST using Snyk
4. Versioning - reading from package.json and auto-increment using a GhAC.

## CI
1. **Build** - includes linting & typescript check
2. **Test** - TBD
3. **Code Coverage** - TBD


## CD
1. Use command ``npx wrangler pages deploy <BUILD_PATH> --project-name <PROJECT_NAME> --branch <BRANCH_NAME>``.
2. For NextJS `BUILD_PATH` is `.vercel/output/static`.
3. If `BRANCH_NAME` is not provided, default deployment mode is **PRODUCTION** else **PREVIEW**.
4. <i>Deploys to production environment.</i> - `npx wrangler pages deploy .vercel/output/static --project-name next-cloudflare-app`.
5. <i>Deploys to preview environment.</i> - `npx wrangler pages deploy .vercel/output/static --project-name next-cloudflare-app --branch feature/xyz`.
