# MEAN Enterprise App

A full-stack TypeScript monorepo built with **MongoDB**, **Express**, **Angular**, **Node.js**, and **Zod** using npm workspaces.

## Architecture & Workspace Structure

```text
mean-enterprise-app/
├── apps/
│   ├── client/          # Angular SPA (port 4200, proxies /api -> localhost:4000)
│   │   └── src/
│   │       └── environments/
│   │           ├── environment.ts              # Production environment config
│   │           └── environment.development.ts  # Development environment config
│   └── server/          # Express + Mongoose REST API (port 4000)
└── packages/
    └── shared/          # Shared Zod schemas, enums, and DTO interfaces (@mean-enterprise/shared)

Root Monorepo Commands
npm run dev — Uses concurrently from the root package.json to run the @mean-enterprise/shared TypeScript build watcher, the Express server (apps/server on port 4000), and the Angular client (apps/client on port 4200) side-by-side in one terminal. Best for active full-stack feature work.

npm run build:all — Runs builds sequentially in dependency order (shared -> server -> client) so type declarations and compiled outputs are up to date before starting or committing.

npm run build:shared — Compiles packages/shared (Zod schemas, enums, and DTO interfaces) into packages/shared/dist so apps/server and apps/client pick up shared type/schema changes.

npm run dev:server — Starts only the Express + Mongoose backend on http://localhost:4000, useful when isolating API or MongoDB issues or running the Angular client separately.

Workspace-Specific Commands
npm --workspace=packages/shared run build:watch — Watches packages/shared for edits and recompiles automatically without restarting the whole monorepo.

npm --workspace=apps/server run build — Compiles only apps/server TypeScript sources into apps/server/dist to catch backend type or compile errors quickly.

npm --workspace=apps/client run start — Starts only the Angular dev server (ng serve) on http://localhost:4200 using environment.development.ts and proxying /api to http://localhost:4000.

npm --workspace=apps/client run build — Builds the Angular application bundle (ng build) with production configuration and environment.ts file replacement active.

Database & Git Verification Commands
curl -s http://localhost:4000/api/health — Quick smoke check confirming the Express server is responding on port 4000.

curl -s http://localhost:4000/api/work-items — Fetches all persisted documents from the backend so you can verify GET responses and MongoDB persistence directly from the CLI.

mongosh "mongodb://127.0.0.1:27017/mean_enterprise_app" --eval "db.workitems.find()" — Queries the workitems collection inside mean_enterprise_app directly via MongoDB Shell when you want a terminal snapshot alongside MongoDB for VS Code.

git status — Checks modified and untracked files across packages/shared, apps/server, and apps/client before staging or committing to main.

API Endpoints
GET /api/health — Service health check

GET /api/work-items — List all work items

POST /api/work-items — Create a work item (validated via shared Zod schema)

PATCH /api/work-items/:id — Update a work item's status, priority, title, or description

DELETE /api/work-items/:id — Delete a work item
EOF