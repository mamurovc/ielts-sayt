# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Full-stack IELTS preparation platform built with Next.js 14 (App Router), Supabase, TypeScript, and Tailwind CSS.

## Commands

```bash
npm run dev       # Start development server (localhost:3000)
npm run build     # Production build
npm run lint      # ESLint check
npm run type-check # TypeScript check (tsc --noEmit)
```

## Stack

- **Framework**: Next.js 14 App Router (`/app` directory)
- **Database + Auth**: Supabase (client in `lib/supabase/`)
- **Styling**: Tailwind CSS + shadcn/ui components (`components/ui/`)
- **Language**: TypeScript throughout

## Architecture

### Route structure (`/app`)
- `/` — Landing page
- `/auth` — Login / register pages (Supabase Auth)
- `/dashboard` — Authenticated user dashboard with progress
- `/reading`, `/listening`, `/writing`, `/speaking` — IELTS skill modules
- `/practice` — Full mock tests
- `/vocabulary` — Vocabulary builder
- `/api` — API routes for server-side Supabase calls

### Data layer
- All Supabase calls use the server client (`lib/supabase/server.ts`) in Server Components and API routes
- Browser client (`lib/supabase/client.ts`) only in Client Components
- Row-Level Security (RLS) is enabled — every table is locked behind auth policies
- Database types are generated into `lib/supabase/types.ts`

### Auth flow
- Middleware (`middleware.ts`) protects `/dashboard` and all skill routes
- Session is refreshed via `@supabase/ssr` on every request
