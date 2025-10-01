# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Database (Prisma)
- `npx prisma generate` - Generate Prisma Client (required after schema changes)
- `npx prisma migrate dev --name <name>` - Create and apply new migration
- `npx prisma db seed` - Seed database with sample data
- `npx prisma studio` - Open Prisma Studio to view/edit database

## Architecture

This is a full-stack Next.js 15 todo application using the App Router architecture with Server Actions for data mutations.

### Data Flow Pattern
All database operations follow this pattern:
1. Client components call Server Actions from `app/actions/`
2. Server Actions use the Prisma singleton from `lib/prisma.ts`
3. After mutations, Server Actions call `revalidatePath()` to update the UI
4. Client components receive updated data via server-side props

### Key Architecture Details

**Database Layer**
- SQLite database with Prisma ORM
- Single Prisma Client instance exported from `lib/prisma.ts` (prevents multiple instances in dev)
- Schema has two models: Category and Task with cascade delete relationship
- Environment variable `DATABASE_URL` must be set (defaults to `file:./dev.db`)

**Server Actions Pattern**
- All data mutations are Server Actions in `app/actions/` (marked with `'use server'`)
- `app/actions/categories.ts`: Category CRUD operations
- `app/actions/tasks.ts`: Task CRUD operations
- Server Actions handle validation, database operations, and path revalidation
- Always revalidate relevant paths after mutations (e.g., `/categories`, `/tasks`)

**Component Organization**
- Page components in `app/`: dashboard (`page.tsx`), categories (`categories/page.tsx`), tasks (`tasks/page.tsx`)
- Reusable components in `components/`: `category-list.tsx`, `task-list.tsx`, `sidebar.tsx`
- shadcn/ui components in `components/ui/` (auto-generated, prefer editing source files)

**State Management**
- No client-side state management library
- Server Actions handle mutations and automatic revalidation
- Forms use progressive enhancement (work without JavaScript)

### Important Implementation Notes

**When adding new features:**
- Use Server Actions for any data mutation (create/update/delete)
- Call `revalidatePath()` for all affected pages after mutations
- Include related data with Prisma `include` to minimize database queries
- Keep components small and focused (separate list, item, and form components)

**Database changes:**
1. Update `prisma/schema.prisma`
2. Run `npx prisma generate` to update Prisma Client types
3. Run `npx prisma migrate dev --name <description>` to create migration
4. Update Server Actions and TypeScript types as needed

**Adding new pages:**
- Create in `app/` directory following Next.js 15 App Router conventions
- Add navigation links to `components/sidebar.tsx`
- Use Server Actions for data fetching and mutations
- Call `revalidatePath()` to update related pages