# CLAUDE.md — Moovylist

This document provides project context and guidelines for Claude Code and AI agents working on **Moovylist**.

---

## 📌 Project Overview
**Moovylist** is a personal movie journal built with Next.js (App Router), React 19, TypeScript, Tailwind CSS and Supabase. Users discover films, keep a private watchlist, and log what they watched. TV series are out of scope.

---

## 🛠️ Tech Stack & Architecture
- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **Frontend**: [React 19](https://react.dev/), TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/), shadcn/ui primitives
- **Backend**: [Supabase](https://supabase.com/) (Auth, PostgreSQL, migrations in `supabase/migrations/`)
- **Validation**: Zod
- **Testing**: Vitest + React Testing Library
- **Linting**: [ESLint](https://eslint.org/) (`eslint-config-next`)
- **Package Manager**: `npm`

---

## 🚀 Key Commands

### Development
```bash
npm run dev          # Start local dev server at http://localhost:3000
```

### Build & Production
```bash
npm run build        # Build production bundle
npm run start        # Run production server
```

### Quality & Testing
```bash
npm run lint         # Run ESLint checks
npm run test         # Run Vitest once
npm run test:watch   # Vitest in watch mode
```

---

## 📂 Directory Conventions

```
moovylist/
├── app/                          # Routing layer: pages, layouts, route handlers
│   ├── (auth)/                   # Auth pages, one folder per page
│   │   ├── login/                # page.tsx, actions.ts, schema.ts, components/
│   │   ├── register/
│   │   ├── reset-password/
│   │   ├── verify-email/
│   │   └── create-profile/       # also types.ts
│   ├── (main)/                   # Main app shell and pages
│   └── auth/                     # Supabase callback route and auth-code-error page
├── modules/                      # Shared logic per domain
│   ├── auth/                     # Shared by several auth pages or used outside (auth)
│   │   ├── components/               # auth-shell, fields
│   │   ├── actions.ts                # signOut, resendConfirmation
│   │   ├── schema.ts, types.ts
│   │   ├── onboarding.ts, safe-next.ts
│   │   └── form-data.ts, origin.ts
│   └── movies/, watchlist/, diary/   # Planned domain modules (components/, actions.ts, schema.ts, types.ts)
├── components/
│   ├── ui/                       # Base design system primitives (shadcn)
│   ├── legal/                    # Terms and privacy dialog/content
│   ├── sign-out-button.tsx
│   └── providers.tsx
├── lib/
│   ├── supabase/                 # client.ts, server.ts, session.ts
│   └── utils.ts
├── supabase/migrations/          # SQL migrations
├── public/                       # Static assets
└── proxy.ts                      # Next.js proxy: refreshes the Supabase session
```

### Import boundaries
- A page imports only from its own folder, `modules/*`, `components/` and `lib/`. Never from another page's folder.
- `modules/*` never imports from `app/`. Modules do not import each other directly.
- `components/ui` and `lib` never import from `app/` or `modules/`.
- Every `actions.ts` starts with `"use server"` and exports only async functions; helpers live in separate files.
- Add `components/`, `hooks/` or `types.ts` to a feature only when it needs them.

---

## 🎨 Coding & Style Guidelines

### 1. React & Next.js App Router
- Default to **React Server Components (RSC)**. Only add `'use client'` at the top of files that require browser APIs, state hooks (`useState`, `useEffect`), or interactive event listeners.
- Keep Client Components lean by pushing data fetching to Server Components where possible.
- Use Next.js `<Image>` for images with explicit `width`, `height`, and `alt` tags.
- Use Next.js `<Link>` for internal navigation.

### 2. TypeScript
- Always declare clear interfaces/types for component props, data models, and API responses.
- Avoid `any`. Use `unknown` with type narrowing if types are dynamic.
- Keep feature-specific types in that feature's `types.ts`; derive types from Zod schemas with `z.infer` where possible.

### 3. Styling with Tailwind CSS
- Use utility classes cleanly and avoid arbitrary values when standard design tokens exist.
- Ensure full support for dark mode and responsive layouts (`sm:`, `md:`, `lg:`).
- Keep component styling modular and cohesive.

### 4. Git & Commits
- Write clear, concise commit messages using conventional commits (e.g., `feat:`, `fix:`, `refactor:`, `docs:`).
