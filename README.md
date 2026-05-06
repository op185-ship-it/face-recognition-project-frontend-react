# ClassTrack (Frontend)

React + Vite frontend for a class/attendance tracking app with role-based views for **students**, **teachers**, and **admins**.

## Features

**Student**
- Home dashboard (`/students`)
- Schedules (`/students/schedules`)
- Attendance history (`/students/attendance-history`)
- Subject-wise attendance (`/students/attendance-by-subject`)

**Teacher**
- My classes (`/teachers`)
- Sessions (`/teachers/sessions`)
- Reports (`/teachers/reports`)

**Admin**
- Management (`/admin/managements`)
- Schedules (`/admin/schedules`)
- Teachers (`/admin/teachers`)
- Students (`/admin/students`)

## Tech Stack
- React + React Router
- Vite
- Tailwind CSS + DaisyUI
- lucide-react / react-icons

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- A package manager: `npm` (or `bun` / `pnpm` / `yarn`)

### Install dependencies
```bash
npm install
```

### Configure environment
Copy `.env.example` to `.env` (or create `.env.local`) in the project root:
```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

This app reads the API base URL as `import.meta.env.VITE_API_BASE_URL`.

### Run locally
```bash
npm run dev
```

### Build / Preview / Lint
```bash
npm run build
npm run preview
npm run lint
```

## Project Structure (high level)
- `src/App.jsx` routes + loaders (API calls)
- `src/components/` pages/components (Login, Home, Schedules, Attendance, Admin views, etc.)
- `src/context/` auth and app state

## Notes
- Routes are protected via `src/components/PrivateRoute.jsx`.
- Ensure your backend supports the endpoints used in `src/App.jsx` and other components.
