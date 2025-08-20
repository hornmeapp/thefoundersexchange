# Overview

This is a full-stack web application built with React and Express that features a modern "coming soon" landing page for a founders event. The application uses a monorepo structure with a React frontend and Express backend, connected to a PostgreSQL database through Drizzle ORM. The frontend showcases a sleek black and white design with animations powered by Framer Motion, displaying a countdown timer to November 21st, 2025, and an email signup form.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Comprehensive shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming and design tokens
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **Animations**: Framer Motion for smooth animations and scroll-based effects
- **Forms**: React Hook Form with Zod validation through Hookform resolvers

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Database ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Development**: TSX for TypeScript execution and hot reloading
- **Build System**: ESBuild for production bundling with external dependencies

## Data Storage
- **Primary Database**: PostgreSQL configured through Neon serverless database
- **ORM**: Drizzle with migrations stored in ./migrations directory
- **Schema**: Centralized schema definition in shared/schema.ts with user authentication tables
- **Development Storage**: In-memory storage implementation for development/testing

## Authentication & Authorization
- **Session-based Authentication**: Express sessions with PostgreSQL persistence
- **User Schema**: Basic user model with username/password authentication
- **Password Security**: Prepared for hashing implementation (currently basic setup)
- **Session Configuration**: Secure session cookies with proper domain handling

## External Dependencies
- **Database**: Neon PostgreSQL serverless database (@neondatabase/serverless)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Animation Library**: Framer Motion for page transitions and scroll animations
- **Development Tools**: Replit-specific plugins for development environment integration
- **Font Loading**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)