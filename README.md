# Feed

A social feed application built with React, TypeScript, and Redux Toolkit. Users can sign up, log in, create posts, explore posts from other users, and interact with comments.

## Features

- **Authentication** — Sign up and log in with username/password. Auth state is persisted in Redux with pending/error states.
- **My Posts** — Logged-in users can create, edit, and delete their own posts. Post owners can also edit and delete comments on their posts.
- **Explore** — Browse posts from other users and post comments on them.
- **Secure routing** — Pages are protected via a `secureRoute` HOC that redirects unauthenticated users to `/auth`.
- **Async state tracking** — All API operations (creating, updating, deleting) have dedicated loading and error states shown in the UI.

## Tech Stack

| Layer            | Technology                      |
| ---------------- | ------------------------------- |
| UI               | React 19, TypeScript            |
| Styling          | Tailwind CSS v4                 |
| State management | Redux Toolkit, React Redux      |
| Routing          | React Router v7                 |
| API              | JSONPlaceholder (mock REST API) |
| Build tool       | Vite                            |

## Project Structure

```
src/
├── components/
│   ├── atoms/        # Base elements: Button, Label, FormInput
│   ├── molecules/    # Composed components: Form, FormInput
│   ├── organisms/    # Layout-level components
│   ├── pages/        # Route-level pages: Home, Auth, Explore, MyPosts
│   └── templates/    # PageLayout with shared header/nav
├── hoc/
│   └── SecureRoute.tsx   # Auth guard HOC
├── store/
│   ├── AuthSlice.ts      # Auth state: isAuthenticated, user, userId
│   ├── UsersSlice.ts     # Registered users list
│   ├── PostsSlice.ts     # Posts + comments CRUD with async thunks
│   └── store.ts          # RootState, AppDispatch exports
├── types/
│   └── sharedTypes.ts    # Shared interfaces: Post, Comment, AuthType
└── utils/
    ├── fetchWrapper.ts   # Fetch abstraction returning [data, error]
    └── postModals.ts     # All API calls for posts and comments
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## Routes

| Path                | Component                      | Protected |
| ------------------- | ------------------------------ | --------- |
| `/`                 | Home (My Posts / Explore tabs) | Yes       |
| `/auth?mode=login`  | Auth — Login                   | No        |
| `/auth?mode=signup` | Auth — Sign Up                 | No        |
| `/profile`          | Profile                        | Yes       |
| `/about`            | About                          | No        |
