# EDGE Runtime (V8 Chrome)

## Features
1. Extremely fast. Runs on edge (CDNs).
2. Low latency static/dynamic content serve.
3. Edge functions runs in **ms**. Max timeout is ~ 10s.

## Node vs [Edge](https://nextjs.org/docs/app/api-reference/edge#unsupported-apis) Runtime
1. Limited interop. Can't use many Node APIs on Edge runtime.
2. Because CF Pages app run on Edge runtime so any code which is dynamic (compiles at runtime) has to be serverd by EDGE servers which doesn't have support for many Node APIs.

### Edge Runtime pitfalls

The Edge Runtime has some restrictions including:
- Native Node.js APIs are not supported. For example, you can't read or write to the filesystem.
- `node_modules` can be used, as long as they implement ES Modules and do not use native Node.js APIs.
- Calling require directly is not allowed. Use ES Modules instead.
- [CF Pages Edge Troubleshoot](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-nextjs-site/#troubleshooting)

### Good to knows.
1. Use edge runtime on pages/routes where Server actions/DB is called to run server side-side code.
2. Run `npm run preview` before pushing code changes **[TBD - prePush git hook]**