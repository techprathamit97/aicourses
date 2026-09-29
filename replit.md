# aicourse.cloud

Practical career acceleration for AI, data, automation, and cloud.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Blog env: `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`, `VITE_SANITY_API_VERSION` (optional), and `VITE_SANITY_USE_CDN` (optional)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/skillforge-training/src/App.tsx` — routes, shared shell, page content, SEO metadata, course filters, and contact flow
- `artifacts/skillforge-training/src/lib/sanity.ts` — Sanity REST/GROQ integration, fallback articles, and Portable Text handling
- `artifacts/skillforge-training/src/index.css` — aicourse.cloud visual system and responsive layout
- `artifacts/skillforge-training/public/robots.txt` and `sitemap.xml` — crawl directives for search engines

## Architecture decisions

- The blog uses Sanity's public read API from the browser, so no private token is required or exposed.
- The local editorial fallback keeps the blog usable before Sanity credentials and documents are available.
- The site remains a frontend-only marketing experience; contact capture is intentionally a local success flow until a delivery provider is selected.

## Product

aicourse.cloud helps people build practical capability in AI, automation, data, and cloud through short courses, learning paths, field notes, and a conversation-first contact flow.

## User preferences

- Brand name: aicourse.cloud

## Gotchas

- Vite defaults to port 5173 and `/` when run outside the managed workflow, so `npm start`/`pnpm start` can launch the site locally.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
