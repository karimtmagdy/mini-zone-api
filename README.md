# Mini Zone API

Backend REST API for the Mini Zone application, built with Node.js, Express, TypeScript, MongoDB, and Mongoose.

> **Repository status:** This README describes the code currently present on the `develop` branch. A module is not considered available through the API merely because placeholder files or draft routes exist.

## Tech stack

- **Node.js 24** and **Express 4** — HTTP server and routing.
- **TypeScript** — application language and type checking.
- **MongoDB** and **Mongoose** — persistence and data modeling.
- **Zod** — request validation.
- **JWT** — access-token authentication.
- **Cookie-based sessions** — refresh-session handling and rotation.
- **Vitest** and **Supertest** — testing tools.
- **Vercel Functions / serverless-http** — deployment-related dependencies.

## Architecture

The source code is organized by responsibility:

```text
src/
├── app/
│   ├── mapping/             # Map domain entities to API response shapes
│   └── use-cases/           # Application use cases
├── common/
│   ├── api/                 # Application/API errors
│   ├── generator/           # Shared generators and state transitions
│   ├── lib/                 # Shared utilities
│   ├── middleware/          # Authentication, authorization, validation and errors
│   ├── plugin/              # Shared plugins
│   ├── rule/                # Role and permission rules
│   └── services/            # Shared services (e.g. JWT)
├── domain/
│   ├── dto/                 # Data transfer types
│   ├── entities/            # Domain entities
│   ├── interfaces/          # Repository contracts
│   └── types/               # Domain types
├── infra/
│   ├── config/              # Application, database and runtime configuration
│   ├── db/                  # Mongoose models and schema fields
│   └── repo/                # Repository implementations
├── presentation/
│   ├── controller/          # HTTP controllers
│   ├── routes/              # Express routers
│   └── validator/           # Zod request schemas
├── types/                   # Shared TypeScript declarations
├── index.ts                 # Express application setup
├── processes.ts             # Background/process initialization
└── server.ts                # Local HTTP server entry point
```

### Layer responsibilities

| Area | Responsibility |
|---|---|
| `domain` | Core entities, domain types, DTOs and repository contracts. |
| `app` | Use cases and mapping between entities and presentation shapes. |
| `infra` | MongoDB/Mongoose persistence, repository implementations and configuration. |
| `presentation` | HTTP routes, controllers and request validation. |
| `common` | Shared errors, middleware, utilities, services and business rules. |

The dependency direction is intended to keep application/domain logic independent from HTTP and database details. Repository contracts live in `domain`; their Mongoose implementations live in `infra`.

## Current API status

All mounted API routes use the `/api/v1` prefix.

The route registry in `src/presentation/routes/index.ts` currently mounts these routers:

| Module | Base path | Current status |
|---|---|---|
| Authentication | `/api/v1/auth` | Mounted |
| Brands | `/api/v1/brands` | Mounted |
| Employees | `/api/v1/employees` | Mounted |

### Authentication

The currently registered authentication endpoints are:

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/v1/auth/register` | Register a customer account |
| `POST` | `/api/v1/auth/login` | Log in and create a session |
| `POST` | `/api/v1/auth/refresh` | Refresh/rotate the session |
| `POST` | `/api/v1/auth/logout` | Log out (authenticated) |
| `GET` | `/api/v1/auth/me` | Get the current account (authenticated) |

Password reset/change endpoints are not currently registered in the auth router.

### Brands

The brand router currently provides:

| Method | Endpoint |
|---|---|
| `GET` | `/api/v1/brands` |
| `POST` | `/api/v1/brands` |
| `GET` | `/api/v1/brands/:brandId` |
| `PATCH` | `/api/v1/brands/:brandId` |
| `DELETE` | `/api/v1/brands/:brandId` |
| `PATCH` | `/api/v1/brands/archive/:brandId` |
| `PATCH` | `/api/v1/brands/restore/:brandId` |
| `PATCH` | `/api/v1/brands/status/:brandId` |

### Employees

The employee router is protected by authentication and permission checks. Its registered endpoints include:

| Method | Endpoint |
|---|---|
| `POST` | `/api/v1/employees/bootstrap` |
| `POST` | `/api/v1/employees/hire` |
| `GET` | `/api/v1/employees` |
| `POST` | `/api/v1/employees` |
| `GET` | `/api/v1/employees/:employeeId` |
| `PATCH` | `/api/v1/employees/:employeeId` |
| `DELETE` | `/api/v1/employees/:employeeId` |
| `PATCH` | `/api/v1/employees/archive/:employeeId` |
| `PATCH` | `/api/v1/employees/restore/:employeeId` |
| `PATCH` | `/api/v1/employees/status/:employeeId` |

The bootstrap endpoint is intended for initial administrator setup. The hire endpoint creates a login account and links an employee profile.

## Modules under development

The repository contains early files, schemas, or draft route definitions for additional areas, but they are **not currently mounted in the API route registry**. They should not be treated as usable API endpoints yet.

Examples include:

- Categories and subcategories
- Products and variants
- Inventory and inventory movements
- Purchasing and sales orders
- Suppliers, warehouses and dashboard

The intended domain model keeps products shared across warehouses, stores variants as a separate model linked to a product, and tracks stock independently per warehouse. These are design directions; the presence of draft files does not mean the workflows are implemented.

## Getting started

### Requirements

- Node.js **24.x**
- npm
- A MongoDB connection string

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a local `.env` file and provide the environment values required by the application, including your MongoDB connection settings and authentication configuration.

Do not commit `.env` or real credentials. Use `.env.example` to document the required variable names without secrets.

### Run in development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Run tests

```bash
npm test
```

### Start the built server

```bash
npm start
```

## API documentation

See [API_DOCS.md](./API_DOCS.md) for the frontend integration guide. Check the current route registry and module status above when determining which endpoints are actually available; documentation for a planned module does not mean its router is mounted.

## Development workflow

- Use `develop` for ongoing development and integration.
- Use `main` for the production-ready branch.
- Review the diff and run the relevant checks before merging `develop` into `main`.

## License

This repository is marked as private in its package metadata and declares the Apache-2.0 license. Confirm the intended distribution/license terms before publishing or redistributing the project.
