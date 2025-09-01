# Allan Mudan Ministries E-commerce Platform

## Overview

This is a full-stack e-commerce platform for Allan Mudan Ministries, designed to sell spiritual literature, audio teachings, and digital resources. The application features a modern React frontend with a Node.js/Express backend, supporting multiple product formats (books, audio, digital downloads) and payment processing through Stripe. The platform includes user authentication, cart management, order processing, and administrative capabilities for product and order management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side navigation
- **UI Components**: Radix UI primitives with shadcn/ui components for consistent design
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: React Context for authentication and cart state, TanStack Query for server state
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with middleware for authentication and error handling
- **Authentication**: JWT-based authentication with bcrypt for password hashing
- **Session Management**: Express sessions with PostgreSQL session store

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle migrations with shared schema types
- **Development Storage**: In-memory storage implementation for development/testing

### Database Schema Design
- **Users**: Authentication and profile management with role-based access (customer/admin)
- **Products**: Flexible product catalog supporting multiple formats and categories
- **Orders**: Complete order lifecycle with payment tracking and customer information
- **Cart**: Session-based cart management linked to authenticated users
- **Order Items**: Detailed order line items with pricing history

### Authentication and Authorization
- **Strategy**: JWT tokens stored in localStorage with HTTP-only session cookies
- **Password Security**: bcrypt hashing with salt rounds
- **Role-Based Access**: Customer and admin roles with middleware protection
- **Session Management**: PostgreSQL-backed sessions for server-side state

### Payment Processing
- **Provider**: Stripe integration with both client-side and server-side components
- **Payment Methods**: Credit card processing with Stripe Elements
- **Currency Support**: Multi-currency support (GBP, USD, NGN) with real-time conversion
- **Payment Flow**: Secure payment intent creation and confirmation process

### API Architecture
- **Design Pattern**: RESTful endpoints with consistent error handling
- **Request/Response**: JSON-based communication with proper HTTP status codes
- **Middleware Stack**: Authentication, logging, error handling, and request parsing
- **Error Handling**: Centralized error handling with proper status codes and messages

### Development and Build Tools
- **Build System**: Vite for fast development and optimized production builds
- **Type Safety**: TypeScript throughout the stack with shared type definitions
- **Code Quality**: ESLint and Prettier for consistent code formatting
- **Development Server**: Hot module replacement with proxy for API requests

## External Dependencies

### Payment Processing
- **Stripe**: Complete payment processing platform
  - Stripe Elements for secure card input
  - Payment Intents API for transaction processing
  - Webhook handling for payment status updates

### Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database access layer
- **Drizzle Kit**: Database schema management and migrations

### UI and Design System
- **Radix UI**: Headless UI primitives for accessibility
- **shadcn/ui**: Pre-built component library
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

### Authentication and Security
- **bcryptjs**: Password hashing and verification
- **jsonwebtoken**: JWT token generation and verification
- **express-session**: Session management middleware
- **connect-pg-simple**: PostgreSQL session store

### Development and Build Tools
- **Vite**: Modern build tool and development server
- **TypeScript**: Static type checking across the application
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **class-variance-authority**: Type-safe variant API for components
- **clsx**: Conditional class name utility
- **wouter**: Lightweight client-side routing