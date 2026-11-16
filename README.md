# Nexus CRM

A responsive CRM dashboard prototype built with the Next.js App Router, TypeScript, React, and Tailwind CSS. All customer, deal, and task data is local mock data; no backend or account is required.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The demo login accepts any valid email address and a password with at least eight characters. Choose Manager for the existing full dashboard or Employee for an employee dashboard showing employee-assigned tasks. These are client-side demo roles, not production authentication.

## Features

- Overview dashboard with revenue chart, summary cards, activity, tasks, and pipeline snapshot.
- Customer directory with search, status filtering, sorting, pagination, customer creation, and dynamic detail pages.
- Deal pipeline organized by sales stage.
- Searchable task list with priority badges, interactive completion, creation, and role-based assignment.
- Task status badges, due dates, and a profile summary on the settings page.
- Manager and employee demo workspaces with employee task visibility and local session persistence.
- Notification and appearance preferences with persistent light/dark theme preference.
- Responsive navigation and a workspace command palette (`Ctrl+K` / `⌘K`) for pages and customers.
- Reusable UI primitives for cards, buttons, badges, tables, search, dropdowns, pagination, empty states, skeletons, and modals.

Newly added customers and tasks are stored in browser local storage and can be opened from the directory. The bundled sample data lives in `data/mock-data.ts`.

## Routes

| Route | Page |
| --- | --- |
| `/login` | Login |
| `/` | Dashboard |
| `/customers` | Customer directory |
| `/customers/[id]` | Customer details |
| `/deals` | Sales pipeline |
| `/tasks` | Tasks |
| `/settings` | Notification and appearance preferences |
| `/presentation.html` | Project presentation |

## Checks

```bash
npm run typecheck
npm run build
npm audit
```

## Screenshots

| Page | Desktop | Mobile |
| --- | --- | --- |
| Dashboard | ![Dashboard at desktop width](./public/screenshots/dashboard-desktop.png) | ![Dashboard at mobile width](./public/screenshots/dashboard-mobile.png) |
| Customers | ![Customers at desktop width](./public/screenshots/customers-desktop.png) | ![Customers at mobile width](./public/screenshots/customers-mobile.png) |
| Deals | ![Deals at desktop width](./public/screenshots/deals-desktop.png) | ![Deals at mobile width](./public/screenshots/deals-mobile.png) |

## Deployment and presentation

The app is configured as a standard Next.js project and can be deployed from the GitHub repository through Vercel. Publishing it requires access to the project owner's Vercel account. The short [project presentation](./public/presentation.html) describes the design and reusable component architecture.
