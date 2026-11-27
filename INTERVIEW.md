# The 30 most-asked Next.js interview questions (EP 21)

Short answers. Each one links back to the episode that measured it on PrepBoard.

## 1–5: Rendering

- **1. Server vs Client Component?** Server: runs only on the server, ships no JS (Client: `use client`, hydrates in the browser (EP 2))
- **2. Where should `use client` go?** At the leaves: it's a door, everything below ships (EP 2: one move, ~70% less JS)
- **3. What is hydration?** React attaches to server HTML by rendering again (first render must match (EP 17))
- **4. What's the static shell?** The prerendered part, sent instantly (the rest streams in (EP 4, 7))
- **5. What does Suspense do on the server?** Marks a part that can stream later (the shell doesn't wait for it)

## 6–10: Caching

- **6. What does `use cache` do?** A Cache-Control header for a function or component (nothing is cached unless you say so (EP 7))
- **7. What's in the cache key?** The arguments (+ build, closures) (per-user data? the user must be an argument)
- **8. updateTag vs revalidateTag?** `updateTag`: your write, read-your-writes (`revalidateTag(tag, "max")`: webhooks, stale-while-revalidate (EP 8))
- **9. "Why is my page stale?"** The cache is working. Tell it what changed (EP 20 bug 1: one missing tag)
- **10. When not to cache?** Per-request data: cookies, session (stream it in Suspense instead)

## 11–15: Data & forms

- **11. Avoid request waterfalls?** Start in parallel, fetch where you render (EP 6: 2.7 s → 795 ms)
- **12. What is React `cache()`?** De-duplicates a call per request (not a persistent cache)
- **13. Are Server Actions secure?** They're public endpoints (auth + validate inside every one (EP 10))
- **14. Server Action or Route Handler?** Your UI → Action. Anyone else → Route Handler (webhooks, mobile apps (EP 11))
- **15. Forms without JavaScript?** Works if the form is in the HTML (and you send input back on errors)

## 16–20: Routing

- **16. Route groups and slots?** `(group)`, `@slot`: never in the URL (organise + parallel UI (EP 3))
- **17. A modal that's a URL?** Intercepting route `(.)q/[id]` + a slot (hard reload shows the full page)
- **18. What makes navigation instant?** The shell is already downloaded (prefetching; test with `instant()` (EP 5))
- **19. What is proxy.ts?** Formerly middleware: a network boundary (fast decisions only, narrow matchers (EP 12))
- **20. loading.tsx vs Suspense?** `loading.tsx` = one boundary around the page (add your own per widget (EP 4))

## 21–25: Security

- **21. Can a layout protect a page?** No: layouts don't re-run, data still ships (check next to the data (EP 13))
- **22. Where do auth checks go?** A data access layer, called with the data (proxy is just a filter)
- **23. Session cookie settings?** Signed, httpOnly, secure, sameSite (EP 13)
- **24. What was React2Shell?** CVE-2025-55182: RCE, CVSS 10, Dec 2025 (Flight deserialization; patch fast (EP 14))
- **25. Stop secrets reaching the client?** Map to DTOs, `server-only`, taint (never pass raw DB rows (EP 14))

## 26–30: Performance, testing, upgrades

- **26. Find heavy JavaScript?** `next analyze`, then ask "why is this on the client?" (EP 15: 280 KB → 147 KB)
- **27. Make a page SEO-friendly?** Content in HTML + generateMetadata (OG image, sitemap, JSON-LD (EP 16))
- **28. A page got slower. How?** Measure, diff the build output (`◐` vs `ƒ`) (EP 20 bug 3)
- **29. Test a Next.js app?** Vitest for logic + Actions, Playwright for flows (async Server Components → E2E (EP 18))
- **30. Pages → App migration?** Upgrade first, then route by route (both routers coexist (EP 19))
