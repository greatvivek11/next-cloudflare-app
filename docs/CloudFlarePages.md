# CloudFlare Pages 

## Features
1. DDOS protection.
2. Built-in edge functions (CF workers) support. [FREE tier has a limit].
3. Use 'preview' command to build & test the code before raising PR.

## Pitfalls
1. Only 2 env - PREVIEW, PROD
2. Bindings needs to be manually set in dashboard.
3. wrangler.toml has to contain account id. (no way to mask it.) 
4. Setting env vars for NextApp is very difficult. (couldn't find a way to do it from CF).
5. https://developers.cloudflare.com/pages/platform/limits/

## Docs
https://developers.cloudflare.com/pages/
<br>https://developers.cloudflare.com/workers/