# NEXTJs 14
<h2>Modern Fullstack Web Apps with performance, resiliency and optimizations out of the box. </h2>

## Features
1. React Server Components (RSC) 
2. React Server Actions 
3. Server Side Rendering
4. Middleware
5. App router
5. Routes API
6. Supports <b>EDGE</b> runtime
7. Caching pages and data.
8. Next images optimization.
9. Next font optimization.

## Pitfalls
1. Client/Server components confusion.
2. Steep learning curve (2-3 months).
3. Runs on Node. No support for Bun yet!
4. Can't use Node API's on Edge runtime routes. [Unsupported APIs](https://nextjs.org/docs/app/api-reference/edge#unsupported-apis)
****
## Render modes

### Client Side
1. `"use client"` will render the component on the client. 
2. <b>DO NOT</b> use invoke Server Components directly rather use them as children. 
3. Invoking Server components directly inside client components makes them client component as well <u>implicitly</u>.

3. Are <b>NOT</b> `async`.

```
client.tsx
const ClientComponent = ({children}) => {
    // Assume this is TS code 😉
    ...
    return(
        <>
        {children} // your server components goes here
        </>
    )
}
```
```
server.tsx  
const ServerComponent = async () => {
    ...
}
```

```
app.tsx
const App = async () => {
    return(
        <>
        <ClientComponent>
            <ServerComponent>
        </ClientComponent>
        </>
    )
}
```

### Server Side
1. Can't use `hooks - useState, useEffect` etc.
2. Invoke Server Actions directly in code.
3. Rendered on server and `html` is sent over `request/response` back to user.
4. SEO friendly.
5. Faster initial page loads, web vitals (`TTFB, FCP,INP`, etc.) 
6. Better Lighthouse report. 🎉💯
7. <b>Default</b> mode in NextJS14.
8. use `"use server"` to render code on the server. 
9. Are `async`. 
10. use `const runtime = edge` for server side components.

## Server actions
1. Can only be called on `server`.
2. use `"use server"` <i>directives</i> either at top of the file or at the beginning of the function.
3. Use for <b>CRUD</b> operations.
4. Keeps <i><b>secret</b> credentials, env variables & data</i> on server only.

## Error Handling
1. Classic `try-catch`.
2. Use `ErrorBoundary` scoped to dynamic components.

## Lazy Loading/ Optimizations.
1. Avoid premature optimizations.
2. Use `Suspense` for loading <i>fallback</i> UI while the page loads from the server. [<b>NOT</b> to be confused with data loading.]
3. Use `Spinner` component to show loading state to user while the data loads on `fetch` or `mutations`.
