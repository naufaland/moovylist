# AGENTS.md — Agent Guidelines & Instructions for Moovylist

This file outlines the behavior, architecture rules, and development practices expected of AI agents working in this repository.

---

## 🎯 Repository Purpose

**Moovylist** is a personal movie journal: discover films and TV series, keep a private watchlist, and log viewing experiences. It aims to deliver a fast, responsive, and visually polished experience.

---

## 🧱 Technology Stack & Constraints

- **Framework**: Next.js 16+ (App Router architecture)
- **Language**: TypeScript 5+ (Strict Mode enabled)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4, shadcn/ui primitives
- **Backend**: Supabase (Auth, PostgreSQL, SQL migrations in `supabase/migrations/`)
- **Validation**: Zod
- **Testing**: Vitest + React Testing Library
- **Runtime / Package Manager**: Node.js / `npm`

---

## 📋 Agent Rules & Guidelines

### 1. Architectural Principles

- **Server Components by Default**: Default to React Server Components. Use `'use client'` only when client-side interactivity, state, or browser APIs are required.
- **Folder structure** (see `CLAUDE.md` for the full tree):
  - Page-specific code lives next to its route in `app/<group>/<page>/`: `page.tsx`, `actions.ts`, `schema.ts`, `types.ts`, `data.ts` (data loading and redirects), plus `components/` and `hooks/` only when needed. Keep `page.tsx` limited to UI composition.
  - Code shared by several auth pages, or used outside the `(auth)` group, lives in `modules/auth/`.
  - Title cards, rows and TMDB data live in `modules/home/`, and the Movies and Series pages reuse them from there.
  - Other domain modules (watchlist, diary) live in `modules/<name>/` with `components/`, `actions.ts`, `schema.ts` and `types.ts`. `app/` only assembles them.
  - Generated shadcn primitives go into `components/ui/` and must not be edited by hand. Our own components shared across pages or modules go into `components/shared/`. Legal content (terms, privacy) stays in `components/legal/`.
  - Infrastructure (Supabase clients, session helper, TMDB client) belongs in `lib/`. Small pure helpers belong in `utils/`.
- **Import boundaries**:
  - A page may import from its own folder, from `modules/*`, `components/`, `lib/` and `utils/`.
  - A page must not import from another page's folder.
  - `modules/*` must not import from `app/`, and modules must not import each other directly.
  - `components/ui`, `lib` and `utils` must not import from `app/` or `modules/`.
  - `components/shared` must not import from `modules/`, except `AppNavbar`.
- **Server Actions**: every `actions.ts` starts with `"use server"` and exports only async functions. Helpers (form parsing, origin, etc.) live in separate files without that directive.
- **Create subfolders on demand**: do not add `components/`, `hooks/` or `types.ts` to a feature until it has something to put there.

### 2. Code Quality & Standards

- **TypeScript**: No explicit or implicit `any`. Strive for exhaustive type coverage.
- **Error Handling**: Gracefully handle failed API calls, missing poster images, or network errors with fallback UI and error boundaries.
- **Images**: Always use `next/image` with fallback handling for broken or missing movie posters.
- **Aesthetics**: Deliver high-end visual polish:
  - Dark mode support by default (great for movie browsing).
  - Smooth hover interactions, subtle transitions, skeleton loaders for loading states.
  - Responsive layouts optimized for mobile, tablet, and desktop.

### 3. Verification & Safety

- Before finalizing changes or completing tasks:
  1. Run `npm run lint` to ensure no linting or syntax regressions.
  2. Run `npm run test` to run the Vitest suite.
  3. Run `npm run build` if major structural or type changes were introduced.
- Avoid introducing unnecessary dependencies when standard web APIs or simple utilities suffice.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
