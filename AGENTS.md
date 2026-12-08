# AGENTS.md — Agent Guidelines & Instructions for Moovylist

This file outlines the behavior, architecture rules, and development practices expected of AI agents working in this repository.

---

## 🎯 Repository Purpose
**Moovylist** is a movie and television watchlist and discovery web application. It aims to deliver a fast, responsive, and visually stunning user experience for searching, exploring, and curating movie lists.

---

## 🧱 Technology Stack & Constraints

- **Framework**: Next.js 16+ (App Router architecture)
- **Language**: TypeScript 5+ (Strict Mode enabled)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Runtime / Package Manager**: Node.js / `npm`

---

## 📋 Agent Rules & Guidelines

### 1. Architectural Principles
- **Server Components by Default**: Place components in `components/` and default to React Server Components. Use `'use client'` only when client-side interactivity, state, or browser APIs are required.
- **Colocation & Separation of Concerns**:
  - UI primitives go into `components/ui/`.
  - Feature-specific components go into `components/<feature>/` (e.g., `components/movies/`, `components/watchlist/`).
  - Business logic, API clients (e.g. TMDB / OMDb wrappers), and data mappers belong in `lib/`.
  - Type definitions belong in `types/`.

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
  2. Run `npm run build` if major structural or type changes were introduced.
- Avoid introducing unnecessary dependencies when standard web APIs or simple utilities suffice.
