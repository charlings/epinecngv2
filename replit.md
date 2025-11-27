# EPINEC Technology Consulting Website

## Overview

This is a corporate website for EPINEC, a technology consulting company offering Microsoft Cloud Solutions, IT Advisory, Cybersecurity, and Business Solutions since 2013. The application is a full-stack web platform built with React (frontend) and Express (backend), featuring a contact form system and multiple informational pages about the company's services, solutions, and portfolio.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18 with TypeScript for type-safe component development
- Wouter for client-side routing (lightweight alternative to React Router)
- Single Page Application (SPA) architecture with route-based code splitting

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme system supporting light/dark modes
- Design follows Apple HIG and Material Design principles with a green brand color scheme

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management
- React Hook Form with Zod validation for form handling
- Local state management using React hooks (useState, useEffect)

**Styling Approach**
- Tailwind CSS configured with custom spacing units and color palette
- CSS variables for theme colors (HSL-based color system)
- Responsive design with mobile-first breakpoints
- Custom fonts: Inter for body text, Space Grotesk for headings

### Backend Architecture

**Server Framework**
- Express.js running on Node.js
- HTTP server created using Node's native `http` module
- Middleware-based request processing pipeline

**API Design**
- RESTful API endpoints under `/api` prefix
- JSON request/response format
- Basic error handling with appropriate HTTP status codes
- Two primary endpoints:
  - `POST /api/contact` - Submit contact form messages
  - `GET /api/contact` - Retrieve contact messages

**Data Validation**
- Zod schemas for runtime type validation
- Shared schema definitions between frontend and backend via `@shared` module
- Input validation before database operations

**Storage Layer**
- In-memory storage implementation (`MemStorage`) for development
- Interface-based design (`IStorage`) allowing easy database integration
- Prepared for Drizzle ORM integration with PostgreSQL
- UUID-based primary keys for all entities

**Build System**
- Vite for frontend bundling with React plugin
- esbuild for server-side bundling (production builds)
- Selective dependency bundling to reduce cold start times
- Development mode with HMR (Hot Module Replacement)

### Database Schema (Prepared for PostgreSQL)

**Tables Defined**
- `users` - User authentication (id, username, password)
- `contact_messages` - Contact form submissions (id, firstName, lastName, email, phone, companyName, interest, message, createdAt)

**ORM Configuration**
- Drizzle ORM configured for PostgreSQL dialect
- Drizzle-Zod integration for automatic schema validation
- Migration files output to `./migrations` directory
- Schema defined in `shared/schema.ts` for isomorphic access

### Application Structure

**Directory Organization**
- `/client` - Frontend React application
  - `/src/pages` - Page components (Home, About, Services, Contact, Portfolio, Solutions)
  - `/src/components` - Reusable UI components (Navigation, Footer, theme components)
  - `/src/components/ui` - shadcn/ui component library
  - `/src/lib` - Utility functions and query client configuration
  - `/src/hooks` - Custom React hooks
- `/server` - Backend Express application
  - `index.ts` - Server entry point and middleware setup
  - `routes.ts` - API route definitions
  - `storage.ts` - Data access layer
  - `static.ts` - Static file serving for production
  - `vite.ts` - Vite integration for development
- `/shared` - Isomorphic code shared between client and server
  - `schema.ts` - Database schema and validation definitions
- `/attached_assets` - Static assets (images, extracted website content)
- `/script` - Build scripts

**Routing Structure**
- `/` - Home page with hero carousel
- `/about` - Company information, mission, vision, team
- `/services` - Service offerings overview
- `/contact` - Contact form
- `/portfolio` - Awards and achievements
- `/solutions` - Solutions overview
- `/solutions/business` - Business Solutions (Dynamics 365)
- `/solutions/cloud` - Cloud Solutions (Microsoft 365, Azure)
- `/solutions/cybersecurity` - Cybersecurity offerings
- `/solutions/sypher` - EPINEC Sypher product

## External Dependencies

### Third-Party Services

**Cloud & Database**
- Neon Database (PostgreSQL) - Serverless PostgreSQL configured via `@neondatabase/serverless`
- Database connection via `DATABASE_URL` environment variable

**UI Component Libraries**
- Radix UI - Headless UI components for accessibility
- shadcn/ui - Pre-built component system
- Lucide React - Icon library
- React Icons - Additional icon sets (SiFacebook, SiLinkedin, etc.)

**Form & Validation**
- React Hook Form - Form state management
- Zod - Schema validation
- @hookform/resolvers - Integration between React Hook Form and Zod

**Build & Development Tools**
- Vite - Frontend build tool and dev server
- esbuild - Fast JavaScript bundler for production builds
- TypeScript - Type checking and compilation
- Tailwind CSS - Utility-first CSS framework
- PostCSS with Autoprefixer - CSS processing

**Development-Only Dependencies**
- @replit/vite-plugin-runtime-error-modal - Error overlay for Replit
- @replit/vite-plugin-cartographer - Replit integration
- @replit/vite-plugin-dev-banner - Development banner

**Utility Libraries**
- date-fns - Date manipulation
- clsx & class-variance-authority - Conditional CSS class management
- nanoid - Unique ID generation
- uuid - UUID generation for entities

**Notable Integrations Prepared (in dependencies)**
- connect-pg-simple - PostgreSQL session store (not actively used)
- express-session - Session middleware (not actively used in current routes)
- Drizzle Kit - Database migration tool

### API Endpoints

**Internal API**
- `POST /api/contact` - Submit contact form data
- `GET /api/contact` - Retrieve all contact messages (likely admin-only in production)

**External Assets**
- Google Fonts - Inter and Space Grotesk font families
- Static images stored in `/attached_assets/images/`

### Environment Configuration

**Required Environment Variables**
- `DATABASE_URL` - PostgreSQL connection string for Neon Database
- `NODE_ENV` - Environment mode (development/production)
- `REPL_ID` - Replit deployment identifier (optional, for Replit features)