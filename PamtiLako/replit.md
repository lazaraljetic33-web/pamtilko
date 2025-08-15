# Overview

This is a React-based constitutional law learning application built with TypeScript, focusing on Bosnian constitutional law education. The application provides an interactive study platform where users can learn through questions, take quizzes, and track their progress using spaced repetition algorithms.

The system is designed as a full-stack web application with a React frontend and Express.js backend, featuring a PostgreSQL database for data persistence. The app includes study modules covering various constitutional law topics like the concept of constitution, relationship between constitution and other legal norms, and constitutional arrangements of Bosnia and Herzegovina.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built with React 18 and TypeScript, using a component-based architecture:

- **Framework**: React with TypeScript, built using Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Shadcn/ui components built on top of Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

The application follows a page-based routing structure with four main sections: Dashboard, Study, Quiz, and Progress. Each page is implemented as a separate component with shared UI components for consistency.

## Backend Architecture

The backend uses Express.js with TypeScript in ESM module format:

- **Framework**: Express.js server with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Development**: Hot reloading with tsx for TypeScript execution

The server implements a storage abstraction layer that defines interfaces for all database operations, making it easy to switch between different storage implementations.

## Data Storage

- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Tables**: Users, topics, questions, user progress, and study sessions
- **Spaced Repetition**: Implements SM-2 algorithm for optimized learning schedules

The database schema supports a comprehensive learning system with user progress tracking, difficulty-based question categorization, and session management for analytics.

## Learning System Design

The application implements spaced repetition learning using the SM-2 algorithm:

- **Progress Tracking**: Individual question progress with ease factors, intervals, and repetition counts
- **Adaptive Learning**: Questions are scheduled for review based on user performance
- **Difficulty Classification**: Questions are marked as difficult for focused review
- **Session Analytics**: Study sessions are tracked for progress analysis

# External Dependencies

## Database and Hosting
- **Neon Database**: Serverless PostgreSQL hosting for production database
- **Replit**: Development and hosting platform with integrated development tools

## UI and Styling
- **Radix UI**: Headless UI components for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: For component variant management

## Development Tools
- **Vite**: Build tool and development server with HMR
- **TypeScript**: Type safety across the entire application
- **ESLint/Prettier**: Code quality and formatting tools
- **Drizzle Kit**: Database schema management and migrations

## Learning Algorithm
- **SM-2 Algorithm**: Spaced repetition implementation for optimized learning schedules
- **Date-fns**: Date manipulation for scheduling and progress tracking

The application is structured to be easily deployable on Replit with all necessary configuration files included for seamless development and production deployment.