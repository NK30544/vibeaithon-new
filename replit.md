# vibeAIthon - AI-Focused Hackathon Platform

## Overview

vibeAIthon is a comprehensive hackathon platform specifically designed for AI innovation events. The application provides a complete registration and email campaign system built as a full-stack web application. The platform showcases a structured 4-stage hackathon journey (Ideation → Prototype Submission → Project Submission → Actual Hack) and enables comprehensive participant management with professional email communications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built using React with TypeScript, implementing a single-page application (SPA) pattern. The architecture follows modern React practices with:

- **Component-based structure**: Modular components organized by feature (navigation, hero, about, journey timeline, benefits, contact form, footer)
- **UI Component System**: Utilizes shadcn/ui component library built on Radix UI primitives for consistent, accessible UI components
- **Styling approach**: Tailwind CSS for utility-first styling with custom CSS variables for theming
- **State management**: React Query (TanStack Query) for server state management and form state handled by React Hook Form
- **Routing**: Wouter for lightweight client-side routing
- **Form validation**: Zod schemas for type-safe form validation integrated with React Hook Form

### Backend Architecture
The server follows an Express.js REST API pattern with:

- **API layer**: Express.js server with middleware for logging, JSON parsing, and error handling
- **Storage abstraction**: Interface-based storage system allowing for different implementations (currently in-memory, designed for future database integration)
- **Route organization**: Centralized route registration system with dedicated endpoints for newsletter subscriptions
- **Type safety**: Shared TypeScript schemas between client and server using Zod for validation

### Data Storage Solutions
The application currently implements an in-memory storage system for development, but is architected for PostgreSQL integration:

- **Schema definition**: Drizzle ORM schema definitions for users and newsletter subscribers tables
- **Database ready**: PostgreSQL configuration present with Neon Database integration
- **Migration support**: Drizzle Kit configured for database migrations
- **Type generation**: Automatic TypeScript type generation from database schemas

### Registration and Email Campaign System
The platform features a complete participant management system:

- **Comprehensive Registration**: Captures 12+ fields including experience level, interests, social profiles, team preferences, and project ideas
- **Database Integration**: PostgreSQL with Drizzle ORM storing detailed participant information
- **Email Campaigns**: SendGrid integration with professional HTML templates and VibeAIthon branding
- **Admin Dashboard**: Full admin interface at `/admin` for viewing participants and sending campaigns
- **Duplicate Prevention**: Automatic deduplication of email addresses to prevent SendGrid errors
- **Real-time Tracking**: Email delivery status monitoring and subscriber count display

### Development and Build System
The project uses Vite for development and build tooling:

- **Development server**: Vite dev server with HMR (Hot Module Replacement)
- **TypeScript configuration**: Path mapping for clean imports and strict type checking
- **Build process**: Separate client (Vite) and server (esbuild) build processes
- **Asset handling**: Configured for static asset serving and optimization

## External Dependencies

### Database and Storage
- **Neon Database**: Serverless PostgreSQL database service for production data storage
- **Drizzle ORM**: Type-safe ORM for database operations and schema management

### UI and Styling
- **Radix UI**: Headless UI component library providing accessible primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Framer Motion**: Animation library for smooth transitions and interactive elements
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Build tool and development server with React plugin
- **TypeScript**: Type checking and development experience
- **ESBuild**: Fast JavaScript bundler for production builds

### Form and Data Management
- **React Hook Form**: Form state management and validation
- **TanStack Query**: Server state management and caching
- **Zod**: Schema validation for type-safe data handling
- **Date-fns**: Date manipulation utilities

### Email and Communication
- **SendGrid Integration**: Professional email service with verified sender identity system
- **Email Templates**: Branded HTML email templates with vibeAIthon styling (vibe in lowercase, AI in red)
- **Bulk Email Support**: Batch processing for email campaigns with error handling
- **Admin Controls**: Complete admin interface for participant management and email campaigns

## Recent Successful Implementations (August 2025)

- **Email System Operational**: Successfully implemented and tested email campaigns with SendGrid integration
- **Database Migration**: Completed transition from in-memory storage to PostgreSQL with participant data
- **Admin Dashboard**: Fully functional admin interface for participant and email management
- **Duplicate Resolution**: Implemented email deduplication preventing SendGrid delivery errors
- **Production Ready**: Email system confirmed working with real deliveries to registered participants
- **Brand Consistency**: Updated all platform branding to vibeAIthon style (vibe lowercase, AI in red)
- **Gallery System Complete**: Full gallery functionality with laptop file uploads, object storage integration, and admin management
- **Gallery Page Separation**: Gallery moved to dedicated `/gallery` page, removed from main homepage for cleaner UX
- **Chief Mentor Section**: Added dedicated section featuring Nelson Kulandairaj with professional profile, achievements, and inspirational content

The application is production-ready with complete participant management and email campaign capabilities, supported by robust database storage and comprehensive error handling throughout the stack.