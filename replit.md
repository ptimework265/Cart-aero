# Aerotec E-Commerce Platform

## Overview
Aerotec is a full-featured e-commerce platform specializing in computer hardware and components. The application is built as a clone of mdcomputers.in structure and functionality, rebranded with Aerotec styling.

## Tech Stack
- **Frontend**: React with TypeScript, Vite, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **State Management**: TanStack Query for server state
- **Routing**: wouter

## Project Structure
```
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── layout/        # Header, Footer, Layout
│   │   │   ├── products/      # ProductCard, ProductGrid, ProductFilters
│   │   │   ├── home/          # Homepage sections
│   │   │   └── ui/            # shadcn components
│   │   ├── pages/             # Page components
│   │   │   ├── admin/         # Admin panel pages
│   │   │   └── ...            # Customer-facing pages
│   │   ├── hooks/             # Custom React hooks (useCart, useAuth)
│   │   ├── lib/               # Utility functions
│   │   └── context/           # React context providers
├── server/                    # Backend Express application
│   ├── routes.ts              # API route definitions
│   ├── storage.ts             # Database operations
│   └── index.ts               # Server entry point
├── shared/                    # Shared code between frontend/backend
│   └── schema.ts              # Drizzle database schema
└── design_guidelines.md       # Design system documentation
```

## Key Features
1. **Product Catalog**: Browse products by category, brand, search, or featured items
2. **Product Details**: Full specifications, pricing, stock status, related products
3. **Shopping Cart**: Session-based cart with quantity management
4. **Checkout Flow**: Multi-step checkout with order placement
5. **User Authentication**: Replit Auth integration for user login
6. **Admin Panel**: Dashboard, product/category/order management

## Database Schema
- **users**: Customer accounts (integrated with Replit Auth)
- **admins**: Admin accounts for backend management
- **products**: Product catalog with pricing, stock, images
- **categories**: Product categories with hierarchy
- **brands**: Product brands
- **specifications**: Product technical specifications
- **carts**: Shopping cart sessions
- **cart_items**: Items in cart
- **orders**: Customer orders
- **order_items**: Items in orders

## Design System
- **Primary Color**: Red (#FF0606) - CTAs, prices, badges
- **Secondary Color**: Gray (#6C757D) - Secondary text
- **Typography**: Roboto font family
- **Style**: Sharp corners (rounded-none on buttons), information-dense layouts
- **Theme**: Light/dark mode support

## Running the Application
```bash
npm run dev         # Start development server (frontend + backend)
npm run db:push     # Push schema changes to database
```

## API Endpoints
- `GET /api/products` - List products (supports ?category, ?brand, ?search, ?featured, ?deals)
- `GET /api/products/:slug` - Get product details
- `GET /api/categories` - List all categories
- `GET /api/brands` - List all brands
- `GET /api/cart` - Get cart contents
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove cart item
- `POST /api/orders` - Place new order
- `GET /api/admin/*` - Admin endpoints for management

## Recent Changes
- December 2024: Initial build with complete e-commerce functionality
- Fixed query parameter handling in frontend components
- Added order confirmation page
- Seeded database with sample products and brands

## User Preferences
- Sharp-cornered design (no rounded buttons)
- Red accent color for primary actions
- Information-dense layouts inspired by Amazon/Newegg
- Aerotec branding throughout
