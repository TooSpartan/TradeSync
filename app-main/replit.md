# PropFirm Manager

## Overview

PropFirm Manager is a comprehensive trading dashboard application designed to help traders monitor and manage their proprietary trading firm accounts. The application provides real-time insights into account performance, funding status, and payout tracking across multiple trading categories including futures, forex, crypto, and personal accounts. Built with a modern tech stack, it offers interactive charts, detailed analytics, and a responsive interface for both desktop and mobile users.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses **React 18** with **TypeScript** for type safety and modern component development. The UI is built with **shadcn/ui** components based on **Radix UI** primitives, providing accessible and customizable interface elements. **Tailwind CSS** handles styling with a dark theme design system using CSS custom properties for consistent theming.

**State Management**: The application uses React's built-in state management with hooks, complemented by **TanStack Query** (React Query) for server state management, caching, and data synchronization.

**Routing**: Implemented with **Wouter**, a lightweight client-side routing library that provides a smaller bundle size alternative to React Router.

**Charts and Visualization**: **Recharts** library provides interactive charts including line charts, bar charts, and pie charts for displaying financial data and performance metrics.

### Backend Architecture
The backend is built with **Express.js** and **TypeScript**, providing a REST API architecture. The server includes middleware for request logging, JSON parsing, and error handling.

**Development Setup**: The application uses **Vite** as the build tool and development server, with hot module replacement (HMR) for efficient development. The server integrates with Vite's middleware in development mode for seamless full-stack development.

**Build Process**: Production builds use **ESBuild** for the server bundle and Vite for the client bundle, optimizing for performance and smaller bundle sizes.

### Data Storage Solutions
**Database**: **PostgreSQL** is configured as the primary database with **Drizzle ORM** for type-safe database operations and schema management.

**Database Schema**: The schema includes tables for accounts, payouts, and users, with proper relationships and constraints. Drizzle generates TypeScript types from the schema for end-to-end type safety.

**Migration System**: Drizzle Kit handles database migrations and schema changes, with migrations stored in the `/migrations` directory.

**Development Storage**: For development and testing, the application includes an in-memory storage implementation that mimics the database interface.

### Authentication and Authorization
The current implementation includes a basic user schema with username and password fields, suggesting plans for authentication. The frontend uses HTTP-only cookies for session management (evident from the query client configuration with `credentials: "include"`).

### External Dependencies

**Database Services**: 
- **Neon Database** (@neondatabase/serverless) - Serverless PostgreSQL database platform
- **PostgreSQL** - Primary database system

**UI and Design System**:
- **Radix UI** - Comprehensive set of accessible UI primitives
- **shadcn/ui** - Pre-built component library based on Radix UI
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

**Data Management**:
- **TanStack Query** - Server state management and caching
- **Drizzle ORM** - Type-safe database ORM
- **Zod** - Schema validation library

**Development and Build Tools**:
- **Vite** - Build tool and development server
- **TypeScript** - Type checking and compilation
- **ESBuild** - JavaScript bundler for production builds

**Chart and Visualization**:
- **Recharts** - React charting library
- **date-fns** - Date manipulation utilities

**Form Management**:
- **React Hook Form** - Form state management
- **@hookform/resolvers** - Validation resolvers for React Hook Form

**Session Management**:
- **connect-pg-simple** - PostgreSQL session store for Express sessions

The application is designed with a clear separation of concerns, making it maintainable and scalable. The use of TypeScript throughout the stack ensures type safety, while the modular architecture allows for easy feature additions and modifications.