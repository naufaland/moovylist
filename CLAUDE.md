# CLAUDE.md — Moovylist

This document provides project context and guidelines for Claude Code and AI agents working on **Moovylist**.

---

## 📌 Project Overview
**Moovylist** is a modern movie and TV show discovery & watchlist tracking web application built with Next.js (App Router), React 19, TypeScript, and Tailwind CSS.

---

## 🛠️ Tech Stack & Architecture
- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **Frontend**: [React 19](https://react.dev/), TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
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

### Quality & Linting
```bash
npm run lint         # Run ESLint checks
```

---

## 📂 Directory Conventions

```
moovylist/
├── app/                  # Next.js App Router pages, layouts, and route handlers
│   ├── layout.tsx        # Root layout with fonts & metadata
│   ├── page.tsx          # Homepage
│   └── globals.css       # Tailwind & global stylesheet
├── components/           # Reusable UI and feature components
│   ├── ui/               # Base design system primitives (buttons, inputs, cards)
│   └── movies/           # Domain-specific components (movie card, watchlist, etc.)
├── lib/                  # Utilities, helper functions, and shared client/server code
├── types/                # Shared TypeScript types and interfaces
├── public/               # Static assets (images, icons, SVGs)
├── package.json          # Dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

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
- Export shared domain types in dedicated files (e.g., `types/movie.ts`).

### 3. Styling with Tailwind CSS
- Use utility classes cleanly and avoid arbitrary values when standard design tokens exist.
- Ensure full support for dark mode and responsive layouts (`sm:`, `md:`, `lg:`).
- Keep component styling modular and cohesive.

### 4. Git & Commits
- Write clear, concise commit messages using conventional commits (e.g., `feat:`, `fix:`, `refactor:`, `docs:`).
