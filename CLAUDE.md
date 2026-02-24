# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a podcast platform web application built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4.

## Development Commands

All commands should be run from the workspace root:

- `npm run dev` – Start development server at http://localhost:3000
- `npm run build` – Build for production
- `npm run start` – Start production server

For database operations:
- `npx prisma generate` – Generate Prisma client (after schema changes)
- `npx prisma db push` – Push schema changes to SQLite database
- `npx prisma studio` – Open Prisma Studio to view/edit data

## Architecture

### Stack
- **Frontend**: Next.js 16 with App Router, React 19, React Compiler enabled
- **Styling**: Tailwind CSS v4+ with CSS variables, shadcn/ui components
- **Database**: SQLite (development) with Prisma ORM; PostgreSQL configured for production
- **Authentication**: Better Auth with email/password, GitHub, sessions
- **State Management**: Zustand with persistence for client-side state
- **UI Components**: shadcn/ui (Radix UI primitives) with Tailwind

### Key Architecture

**Global Layout** (`src/app/layout.tsx`):

- Wraps all pages with ThemeProvider and ClientLayout
- ClientLayout includes Navbar (global), SessionProvider, and AudioPlayer

**Authentication Flow**:

- Better Auth handles auth on server side
- Client uses `auth-client.ts` for signIn, signUp, signOut, useSession
- Auth state managed in Zustand store (`src/lib/store.ts`)

**Database**:

- Prisma schema in `prisma/schema.prisma` with User, Podcast, Session, Account models
- Generated client at `src/generated/prisma`

**Pages**:

- `/` - Home with podcast grid
- `/discover` - Discover podcasts (placeholder)
- `/subscriptions` - User subscriptions (placeholder)
- `/upload` - Upload podcast (requires auth)
- `/profile` - User profile settings (requires auth)
- `/auth/login` - Login page
- `/auth/register` - Register page
- `/podcast/[id]` - Podcast detail page

### State Management

Zustand store (`src/lib/store.ts`) manages:

- User authentication state
- Podcast list
- Current playing podcast
- Playback state
- Search query

State is partially persisted to localStorage (`podcast-platform-storage`).

### UI Components

- Navbar is in ClientLayout for global display across all pages
- Theme toggle button in Navbar (light/dark mode)
- Uses shadcn/ui components in `src/components/ui/`
- Custom components in `src/components/`

## Environment Variables

- `DATABASE_URL` – Database connection (SQLite: `file:./dev.db`)
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` – GitHub OAuth (optional)

## Database Setup

```bash
npx prisma generate
npx prisma db push
```

## Notes

- React Compiler is enabled (`reactCompiler: true` in `next.config.ts`)
- Tailwind CSS v4 uses `@tailwindcss/postcss` plugin (no `tailwind.config.js`)
- Prisma client imported via `@/generated/prisma`
