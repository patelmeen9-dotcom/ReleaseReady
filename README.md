# ReleaseReady

ReleaseReady is a frontend prototype for coordinating software projects, change requests, impact assessments, UAT, and release readiness.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Production verification uses `npm run build`; `npm run lint` runs ESLint.

## Workspace routes

- `/` - Portfolio overview with request distribution, activity, and upcoming releases
- `/projects` and `/projects/[projectId]` - Searchable portfolio and project details
- `/change-requests` and `/change-requests/[requestId]` - Filterable request queue and change detail
- `/impact-analysis` - Risk, affected modules, components, and dependencies
- `/uat` and `/uat/[testId]` - Test case queue and interactive acceptance checklist
- `/release-readiness` - Release portfolio, readiness, UAT completion, and blockers
- `/settings` - Local notification and display preferences

## Prototype scope

The interface uses static demonstration data and client-side state. New projects and change requests, checklist outcomes, notifications, and preferences are not backed by a database or API and may reset when the page or session is refreshed.
