# Praexis Consulting Website

## Overview

Praexis is a corporate institutional website for a Brazilian data consulting company. The site showcases services in Data Analytics, Business Intelligence, Data Engineering, RPA Automation, Data Science/AI, and Data Governance. It features a modern, clean, corporate-premium design with a deep blue color palette, a contact form that saves submissions to a database and sends email notifications, and individual detail pages for each of the six service offerings.

The site is built as a full-stack TypeScript application with a React SPA frontend and an Express API backend, connected to a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router) — not React Router
- **Styling**: Tailwind CSS with CSS variables for theming, using a corporate blue palette (Deep Navy `#0f172a`, Sky Blue `#0ea5e9`)
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives, stored in `client/src/components/ui/`
- **Animations**: Framer Motion for page transitions and scroll animations
- **Forms**: React Hook Form with Zod resolver for validation
- **Data Fetching**: TanStack React Query with a custom `apiRequest` helper
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)
- **Build Tool**: Vite with React plugin
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Page Structure
- `/` — Home (hero, services overview, testimonials)
- `/sobre` — About page
- `/servicos` — Services listing page
- `/contato` — Contact form page
- `/servicos/dados-analytics` — Service detail page
- `/servicos/business-intelligence` — Service detail page
- `/servicos/engenharia-de-dados` — Service detail page
- `/servicos/automacao-rpa` — Service detail page
- `/servicos/data-science-ia` — Service detail page
- `/servicos/governanca-de-dados` — Service detail page

### Backend
- **Runtime**: Node.js with Express
- **Language**: TypeScript, executed via `tsx` in development
- **API Pattern**: RESTful, routes defined in `server/routes.ts` with shared route definitions in `shared/routes.ts`
- **Entry Point**: `server/index.ts` creates an HTTP server, registers API routes, then serves the SPA
- **Dev Server**: Vite dev server middleware is injected via `server/vite.ts` for HMR in development
- **Production Build**: Vite builds the client to `dist/public/`, esbuild bundles the server to `dist/index.cjs`
- **SPA Fallback**: In production, `server/static.ts` serves static files and falls back to `index.html` for all unmatched routes

### Shared Code
- `shared/schema.ts` — Drizzle ORM table definitions and Zod validation schemas (used by both client and server)
- `shared/routes.ts` — API route contracts (paths, methods, input/output schemas) shared between frontend and backend

### Database
- **Database**: PostgreSQL (required, via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema-to-validation integration
- **Schema Push**: `npm run db:push` uses `drizzle-kit push` to sync schema to database
- **Connection**: `pg` Pool in `server/db.ts`
- **Tables**:
  - `contact_submissions` — stores contact form entries (id, name, email, company, message, createdAt)

### Email
- **Library**: Nodemailer
- **Configuration**: SMTP settings via environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`)
- **Behavior**: If SMTP is not configured, emails are logged to console; form submissions are still saved to the database
- **Destination**: `MAIL_TO` env var or defaults to `contato@praexisconsulting.com.br`

### Rate Limiting
- Simple in-memory rate limiting on the contact form endpoint (30-second cooldown per IP)

## External Dependencies

### Required Services
- **PostgreSQL Database**: Must be provisioned and `DATABASE_URL` environment variable set. Used for storing contact form submissions via Drizzle ORM.

### Optional Services
- **SMTP Email Server**: Configure via `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` environment variables. Used by Nodemailer to send contact form notification emails. Falls back gracefully to console logging if not configured.

### Environment Variables
| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SMTP_HOST` | No | SMTP server hostname |
| `SMTP_PORT` | No | SMTP server port (465 for SSL) |
| `SMTP_USER` | No | SMTP authentication username |
| `SMTP_PASS` | No | SMTP authentication password |
| `MAIL_TO` | No | Recipient email for contact form (default: contato@praexisconsulting.com.br) |
| `MAIL_FROM` | No | Sender email address |

### Key NPM Packages
- **Frontend**: react, wouter, framer-motion, @tanstack/react-query, react-hook-form, @hookform/resolvers, tailwindcss, @radix-ui/* (shadcn/ui primitives), lucide-react, zod
- **Backend**: express, drizzle-orm, drizzle-zod, pg, nodemailer, zod
- **Build**: vite, esbuild (via script/build.ts), tsx, drizzle-kit

### Static Assets
- Logo image expected at `client/public/images/logo.png`
- External images from Unsplash used on About page