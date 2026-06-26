# Zylo Next.js boilerplate

The starter cloned into a **`nextjs`** Zylo container. App Router, TypeScript,
Tailwind v3, Radix/shadcn. Designed to clone → install → build → run with **zero
per-container config** on Humanik Cloud.

## Quick start
```bash
pnpm install
pnpm dev      # local dev (http://localhost:3000)
pnpm build    # production build (.next)
pnpm start    # serve the build
```

## The runtime contract (must match `hos-api/src/phoenix/runtimes/nextjs.ts`)
Humanik Cloud runs these verbatim — keep them in sync:

| | value |
|---|---|
| install | `pnpm install` |
| build | `pnpm next build` |
| start | `pnpm start` (→ `next start`) |
| port | `3000` |
| health | `/` |
| artifact | `.next` |

## `next.config.ts` — every setting, and why

- **`productionBrowserSourceMaps: true`** — emits browser source maps in prod.
  Designer Mode (JSX hover-to-edit) needs them to map a clicked DOM node back to
  its source file/line. Without this, Designer Mode can't correlate.

- **`allowedDevOrigins` (commented out)** — Next 15's dev server rejects
  cross-origin HMR/RSC requests. There's **no preview tunnel yet** (only noVNC,
  which is VM viewing), so it's left unset = unrestricted. When a preview tunnel
  exists, add its domain here. A *wrong* value here would block the real preview,
  so unset is intentional.

- **`typescript.ignoreBuildErrors: true` + `eslint.ignoreDuringBuilds: true`** —
  a type or lint error must **never** block a container from building/running.
  The agent ships iteratively; correctness is caught in review, not by failing
  the build. (Run `pnpm type-check` / `pnpm lint` for the real signal.)

- **`outputFileTracingRoot: process.cwd()`** — pins Next's file-tracing root to
  the container dir. The container is cloned standalone, so this stops Next from
  walking up the filesystem looking for a monorepo root.

- **`images: { unoptimized: true }`** — skips Next's image-optimization server.
  Containers have no sharp/loader infra; this keeps images working everywhere
  with zero setup.

- **`poweredByHeader: false`** — drops the `X-Powered-By: Next.js` header.

- **`headers() → Content-Security-Policy: frame-ancestors *`** — lets the app be
  embedded in an **iframe** (the editor preview pane). Open for now; tighten when
  the preview origin is known.

## Stack
Next 15 (pinned `15.5.7`) · React 19 · TypeScript · Tailwind **v3** (v4 was
downgraded — v4's oxide native binding fails on Fly) · Radix + shadcn/ui ·
TanStack Query · Zustand · React Hook Form + Zod · Axios.

## Structure
```
src/app/        App Router routes (login, signup, error/loading/not-found, …)
src/components/ UI (shadcn/Radix)
src/hooks/  src/lib/  src/stores/  src/utils/  src/constants/  src/types/
```
