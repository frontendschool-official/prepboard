# EP 19: migrating a Next 15 Pages Router app

The legacy app started on Next 15.5.29 (Pages Router + a little App Router).

1. `npx @next/codemod@latest upgrade latest`
   - installed next 16.4.6 / react 19.3.1
   - renamed middleware.ts → proxy.ts
   - added `export const instant = false` (needs cacheComponents; removed by hand)
2. Removed a dead `webpack` config (Turbopack is the default builder in 16).
3. `npx @next/codemod@latest next-async-request-api .` then removed the
   `UnsafeUnwrappedCookies` cast by hand.
4. `revalidateTag("questions")` → `revalidateTag("questions", "max")`.
5. Removed the `next lint` script (removed in 16; use the ESLint CLI).
6. Moved `/q/[id]` from pages/ to app/ (both at once is a build error),
   and shared the header between `_app.tsx` and `app/layout.tsx`.
