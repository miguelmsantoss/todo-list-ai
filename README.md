# Todo List with Categories

A modern, full-stack todo list application built with Next.js 15, featuring category management and task organization.

## Features

- **Category Management**: Create, edit, and delete categories for organizing tasks
- **Task Management**: Add, edit, complete, and delete tasks
- **Task Filtering**: Filter tasks by category
- **Progress Tracking**: View completion statistics on the dashboard
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Built with shadcn/ui components and TailwindCSS

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **State Management**: React Server Actions

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## Setup Instructions

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Generate Prisma client**:

   ```bash
   npx prisma generate
   ```

3. **Initialize database and run migrations**:

   ```bash
   npx prisma migrate dev --name init
   ```

4. **Seed the database with sample data**:

   ```bash
   npx prisma db seed
   ```

5. **Start the development server**:

   ```bash
   npm run dev
   ```

6. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```any
todo/
├── app/
│   ├── actions/              # Server Actions
│   │   ├── categories.ts     # Category CRUD operations
│   │   └── tasks.ts          # Task CRUD operations
│   ├── categories/           # Categories page
│   │   └── page.tsx
│   ├── tasks/                # Tasks page
│   │   └── page.tsx
│   ├── layout.tsx            # Root layout with sidebar
│   ├── page.tsx              # Dashboard/Home page
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── sidebar.tsx           # Navigation sidebar
│   ├── category-list.tsx     # Category management UI
│   └── task-list.tsx         # Task management UI
├── lib/
│   ├── prisma.ts             # Prisma client singleton
│   └── utils.ts              # Utility functions
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Database seed script
└── package.json
```

## Database Schema

### Category Model

- `id`: Unique identifier (cuid)
- `name`: Category name
- `tasks`: Relation to tasks

### Task Model

- `id`: Unique identifier (cuid)
- `title`: Task title
- `done`: Completion status (default: false)
- `categoryId`: Foreign key to Category
- `category`: Relation to Category (cascade delete)

## Available Scripts

- `npm run dev`: Start development server with Turbopack
- `npm run build`: Build for production
- `npm start`: Start production server
- `npm run lint`: Run ESLint
- `npx prisma studio`: Open Prisma Studio to view/edit database

## Features Breakdown

### Dashboard (/)

- Overview of total tasks and completion progress
- Category count
- Quick action buttons
- Visual progress bar

### Categories (/categories)

- List all categories with task counts
- Create new categories
- Edit category names (inline editing)
- Delete categories with confirmation dialog
- Cascade delete (deletes all tasks in category)

### Tasks (/tasks)

- List all tasks with category badges
- Create new tasks with category selection
- Toggle task completion with checkbox
- Edit task titles (inline editing)
- Delete tasks with confirmation dialog
- Filter tasks by category
- Completion counter

## Future Improvements

- Task due dates and reminders
- Task priority levels
- Task descriptions/notes
- User authentication
- Multiple users/workspaces
- Dark mode support
- Task search functionality
- Drag-and-drop task reordering
- Task tags/labels
- Export tasks to CSV/JSON
- Calendar view
- Recurring tasks
- Task history/audit log

## License

MIT
