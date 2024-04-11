# CloudFlare Pages built on NextJS 14 using SSR
This is a [Next.js](https://nextjs.org/) project bootstrapped with [`c3`](https://developers.cloudflare.com/pages/get-started/c3).

## Features
1. NextJS 14 (SSR/AppRouter) - [NextJS14](https://nextjs.org/docs)
2. RSC, Server Actions - [RSC](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
3. Jotai (Global state management) - [Jotai](https://jotai.org/docs/core/atom)
4. Biome (Rust based Linter) - [Biome](https://biomejs.dev/guides/getting-started/)
5. Drizzle ORM - [Drizzle Turso](https://orm.drizzle.team/learn/tutorials/drizzle-with-turso)
6. Cloudflare Pages - [Pages](https://developers.cloudflare.com/pages/)

7. Shadcn UI - [Shadcn](https://ui.shadcn.com/docs/installation/next)
8. TailwindCSS - [Tailwind](https://tailwindcss.com/docs/installation)
9. Turso edge DB - [Turso](https://turso.tech/pricing)
10. Zod (Schema validation) - [Zod](https://zod.dev/?id=basic-usage)
11. Auto app versioning.
12. CI/CD using Github Actions.
13. Debug in VSCode using MSEdge browser (in VS or externally).

## Getting Started

Develop locally

```bash
npm i
touch .env.local // or remove example from .env.local.example 
npm run dev
```
Build
```
npm run build //NextJS
npm start
```

Deploy 
```
npm run preview //CF Pages (also builds; run locally before PR)
npm run deploy 
```

## Guidelines
1. Use .editorconfig for consistent dev exp across teams
2. Use same .vscode workspace settings.
3. Applies the recommended VS extensions automatically.

## Docs
1. [NextJS 14](docs/NextJS14.md)
2. [CF Pages](docs/CloudFlarePages.md)
3. [Drizzle](docs/Drizzle.md)
4. [TursoDB](docs/Turso.md)
5. [Styling](docs/Styling.md)
6. [DevOps](docs/DevOps.md)