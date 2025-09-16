# IgniteIn Innovations Landing Page

## Overview

This is a modern, React-based landing page for IgniteIn Innovations Private Limited, a technology startup focused on building cutting-edge solutions. The application features a sleek, futuristic design with animated components, showcasing the company's products, services, and contact information. Built with React, TypeScript, and a full-stack Express.js backend, it provides a professional web presence with interactive elements and smooth user experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Comprehensive shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom color palette (primary orange #FF6600, secondary blue #0056D2)
- **State Management**: TanStack React Query for server state management
- **Build Tool**: Vite for fast development and optimized production builds

### Design System
- **Component Library**: shadcn/ui with "new-york" style configuration
- **Typography**: Inter font family with multiple weights
- **Color Scheme**: Custom brand colors with dark mode support
- **Animations**: CSS transitions and custom scroll-based effects
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Development**: Hot module replacement with Vite integration
- **API Structure**: RESTful API with `/api` prefix routing
- **Error Handling**: Centralized error middleware with proper HTTP status codes

### Data Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon serverless)
- **Schema**: User management with username/password authentication
- **Validation**: Zod schemas for runtime type checking and validation
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development

### Development Architecture
- **Monorepo Structure**: Shared types and schemas between client and server
- **Path Aliases**: Organized imports with @ prefixes for clean code structure
- **Hot Reload**: Development server with automatic restart and browser refresh
- **Type Checking**: Strict TypeScript configuration with incremental compilation

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive set of low-level UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Class Variance Authority**: Type-safe component variant management
- **Lucide React**: Modern icon library for consistent iconography

### Development and Build
- **Vite**: Next-generation frontend build tool with fast HMR
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution engine for development server

### Database and Validation
- **Drizzle ORM**: Modern TypeScript ORM with excellent developer experience
- **Neon Database**: Serverless PostgreSQL platform for scalable data storage
- **Zod**: TypeScript-first schema validation library
- **React Hook Form**: Performant forms library with minimal re-renders

### State Management and Data Fetching
- **TanStack React Query**: Powerful data synchronization for server state
- **Wouter**: Minimalist routing library for single-page applications

### Utilities and Enhancements
- **clsx & tailwind-merge**: Utility for conditional CSS class merging
- **date-fns**: Modern JavaScript date utility library
- **nanoid**: Secure URL-friendly unique string ID generator
- **CMDK**: Command menu component for enhanced user interaction