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

### Authentication Setup
- Demo credentials: `demo@example.com` / `password123`
- Fix demo user: `npx tsx scripts/fix-demo-user.ts` (regenerates bcrypt hash if login fails)

## Architecture

This is a full-stack Next.js 15 todo application with authentication, using the App Router architecture with Server Actions for data mutations.

### Data Flow Pattern
All database operations follow this pattern:
1. Client components call Server Actions from `app/actions/`
2. Server Actions use the Prisma singleton from `lib/prisma.ts`
3. Server Actions check `auth()` session and filter by `userId`
4. After mutations, Server Actions call `revalidatePath()` to update the UI
5. Client components receive updated data via server-side props

### Key Architecture Details

**Authentication System**
- NextAuth.js v5 (Auth.js) with Credentials provider
- JWT session strategy with user ID in token
- bcryptjs for password hashing (10 rounds)
- Middleware in `middleware.ts` protects all routes except `/login` and `/register`
- Authentication logic in `lib/auth.ts` with session callbacks
- Server Actions in `app/actions/auth.ts` for registration
- Login/register forms in `components/auth/` with floating label inputs
- **CRITICAL**: All Server Actions MUST check session and filter by `session.user.id`

**Database Layer**
- SQLite database with Prisma ORM
- Single Prisma Client instance exported from `lib/prisma.ts` (prevents multiple instances in dev)
- Schema has three models: User, Category, Task with cascade delete relationships
- Tasks have priority field: "high", "medium", "low" (default: "medium")
- Environment variables required: `DATABASE_URL`, `AUTH_SECRET`, `NEXTAUTH_URL`

**Server Actions Pattern**
- All data mutations are Server Actions in `app/actions/` (marked with `'use server'`)
- `app/actions/auth.ts`: User registration with bcrypt hashing
- `app/actions/categories.ts`: Category CRUD operations (user-scoped)
- `app/actions/tasks.ts`: Task CRUD operations (user-scoped, priority-sorted)
- `app/actions/dashboard.ts`: Dashboard statistics aggregation (user-scoped)
- Server Actions handle validation, database operations, and path revalidation
- Always revalidate relevant paths after mutations (e.g., `/`, `/categories`, `/tasks`)

**Component Organization**
- Page components in `app/`: dashboard (`page.tsx`), categories, tasks, login, register
- Auth components in `components/auth/`: `login-form.tsx`, `register-form.tsx`
- Dashboard components in `components/dashboard/`: stats cards, charts, priority tasks, quick-add modal
- Enhanced components: `enhanced-category-list.tsx` with progress bars and modals
- shadcn/ui components in `components/ui/` (auto-generated, prefer editing source files)
- Sidebar conditionally rendered only when authenticated

**State Management**
- No client-side state management library
- Server Actions handle mutations and automatic revalidation
- Forms use progressive enhancement (work without JavaScript)
- SessionProvider wraps app in `app/layout.tsx`

### Important Implementation Notes

**When adding new features:**
- Use Server Actions for any data mutation (create/update/delete)
- **ALWAYS** call `const session = await auth()` and check `session?.user?.id`
- Filter ALL database queries by `userId: session.user.id`
- Call `revalidatePath()` for all affected pages after mutations
- Include related data with Prisma `include` to minimize database queries
- Keep components small and focused (separate list, item, and form components)

**Database changes:**
1. Update `prisma/schema.prisma`
2. Run `npx prisma generate` to update Prisma Client types
3. Run `npx prisma migrate dev --name <description>` to create migration
4. Update Server Actions and TypeScript types as needed
5. If migration fails with existing data, create custom SQL to handle defaults

**Adding new pages:**
- Create in `app/` directory following Next.js 15 App Router conventions
- Add navigation links to `components/sidebar.tsx`
- Use Server Actions for data fetching and mutations
- Call `revalidatePath()` to update related pages
- For authenticated pages: fetch `auth()` in page component to get user session

**UI/UX Patterns:**
- Gray/white theme with blue accents (buttons, focus states)
- Floating label inputs: use peer selectors with `bg-gray-100` on focus/filled states
- Priority badges: red (high), gray (medium), green (low)
- Tasks sorted by priority: high → medium → low
- Charts use vibrant colors: pie charts with 7+ colors, bar charts with green/orange
- Modals for create/edit operations (Dialog from shadcn/ui)