# ProjectHub Dashboard App

A React + TypeScript project dashboard application built for the assignment brief. The app follows the provided UI direction and includes mocked authentication, protected routing, Redux state management, async project/task flows, and reusable create/edit forms.

## Features

- Mock login flow with Redux-managed auth state
- Protected routes for dashboard, project details, create project, edit project, and settings
- Auth persistence with `localStorage`
- Project dashboard with:
  - project cards
  - search by project name
  - filter by status
  - loading, empty, and error states
- Project details page with:
  - project summary
  - task list
  - task priority badges
  - task completion toggle with async update handling
- Reusable project form for create and edit
- Mock API layer with simulated network delay
- Clean separation between UI, store logic, and API logic

## Tech Stack

- React
- TypeScript
- Vite
- Redux Toolkit
- React Redux
- Redux Thunk
- React Router

## Project Structure

```text
src/
  api/
    mockApi.ts
  components/
    ProjectCard.tsx
    ProtectedRoute.tsx
    Spinner.tsx
    TaskItem.tsx
  pages/
    DashboardPage.tsx
    LoginPage.tsx
    ProjectDetailsPage.tsx
    ProjectFormPage.tsx
    SettingsPage.tsx
  store/
    authSlice.ts
    index.ts
    projectsSlice.ts
  App.tsx
  App.css
  index.css
  main.tsx
  types.ts
```

## Setup

### Prerequisites

- Node.js 18+ recommended
- npm

### Install dependencies

```bash
npm install
```

### Run the app

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Lint the project

```bash
npm run lint
```

## Authentication

Authentication is mocked and handled through Redux.

- Login fields:
  - Email
  - Password
- Any non-empty email with a password length of at least 6 characters is accepted by the mock API
- On success:
  - auth state is stored in Redux
  - auth state is persisted in `localStorage`
  - user is redirected to `/dashboard`
- On failure:
  - an error message is shown

## Routes

- `/login` - public login page
- `/dashboard` - protected dashboard page
- `/projects/new` - protected create project page
- `/projects/:id` - protected project details page
- `/projects/:id/edit` - protected edit project page
- `/settings` - protected settings placeholder page

Unauthenticated users trying to access protected routes are redirected to `/login`.

## State Management

Redux state is split into two main slices:

### `auth`

- `isLoggedIn`
- `user`
- `loading`
- `error`

### `projects`

- `list`
- `selectedProject`
- `loading`
- `error`

Async work is handled through Redux thunks for:

- login
- logout
- fetch all projects
- fetch project by id
- toggle task status
- create project
- edit project

## UI / UX Coverage

The application includes the UX states requested in the assignment:

- loading states for async pages
- error feedback for auth, project fetch, and task update failures
- empty states for no matching projects and empty task lists
- disabled submit buttons for invalid forms or in-flight submission
- disabled task checkbox while an update is being processed

## Architecture Decisions

- **Redux Toolkit for app state**
  - Keeps async and reducer logic centralized and easier to maintain.
- **Mock API layer in `src/api/mockApi.ts`**
  - Keeps API simulation out of components and mirrors a real integration boundary.
- **Route-level pages with reusable UI components**
  - `ProjectCard`, `TaskItem`, `Spinner`, and `ProtectedRoute` keep page code smaller and easier to reason about.
- **Shared styling through `App.css` and `index.css`**
  - Most of the UI is driven by common classes instead of one-off inline styles.
- **Single reusable project form**
  - Create and edit share the same page and validation logic, reducing duplication.

## What I Would Improve With More Time

- Add automated tests for:
  - auth flow
  - protected routes
  - project filtering
  - task status updates
  - form validation
- Add a real backend or MSW-style API mocking instead of in-memory data
- Improve optimistic task updates with rollback behavior on failure
- Add toast notifications for success and error states
- Add better accessibility polish for keyboard focus, screen readers, and form feedback
- Create a real settings experience instead of a placeholder page
- Add pagination or sorting if the project list grows
- Add responsive refinements for smaller mobile screens

## Assignment Coverage Summary

This project covers the main requirements from the brief:

- React functional components
- Redux + Redux Thunk async flows
- Mock authentication
- Protected routing
- Persisted auth state
- Search and filter on the dashboard
- Project details with task list
- Reusable create/edit form
- Loading, error, and empty states
- Clean folder structure with separated business logic and UI

## Demo Notes

For the assignment video/demo, useful flows to show are:

1. App start and redirect to login when not authenticated
2. Successful login and redirect to dashboard
3. Search and status filtering on the dashboard
4. Open a project and toggle task completion
5. Open edit project, then create a new project
6. Refresh the browser to show persisted auth state

