# Nepthaya Store Management System

## Overview
An offline-first inventory management system for Nepthaya Store. This Excel-like application allows users to efficiently manage products, stock levels, and pricing completely offline using browser LocalStorage.

## Recent Changes (2025-11-02)
**MVP Complete ✅**
- Created Product schema with name, quantity, and price fields
- Implemented LocalStorage-based data persistence for offline functionality
- Built comprehensive frontend with Material Design-inspired data-focused UI
- Added dark mode support with theme toggle and persistence
- Created responsive table view with sorting capabilities (name, quantity, price)
- Implemented add/edit product modal with form validation and pre-filling
- Added delete confirmation dialog
- Included stock status badges (Out of Stock, Low Stock)
- Added real-time search functionality
- Displayed summary metrics (Total Products, Stock Value)
- Fixed crypto UUID browser compatibility issue
- Fixed form reset for proper edit mode functionality
- All automated tests passing (CRUD, search, sort, theme, persistence)

## Project Architecture

### Frontend (React + TypeScript)
- **Main Page**: `/` - Full inventory management interface
- **Components**:
  - `inventory.tsx` - Main page with product table, search, and statistics
  - `product-form-dialog.tsx` - Add/Edit product modal
  - `delete-confirmation-dialog.tsx` - Delete confirmation
  - `theme-provider.tsx` - Dark mode support
  - `theme-toggle.tsx` - Theme switcher button

### Data Layer
- **Storage**: Browser LocalStorage (`client/src/lib/storage.ts`)
- **Schema**: Zod validation schemas in `shared/schema.ts`
- All data persists locally in the browser - no server database required

### Styling
- Tailwind CSS with custom design tokens
- Shadcn UI component library
- Inter font for UI, Roboto Mono for numerical data
- Professional blue color scheme optimized for data management
- Fully responsive design (desktop, tablet, mobile)

## Features
✅ Add products with name, stock quantity, and price
✅ Edit existing products inline
✅ Delete products with confirmation
✅ Search products by name
✅ Sort by name, quantity, or price
✅ Stock status indicators (Out of Stock, Low Stock)
✅ Summary statistics (total products, total stock value)
✅ Dark mode support
✅ Offline-first architecture (LocalStorage)
✅ Fully responsive design
✅ Excel-like table interface

## User Preferences
- Professional, data-focused design
- Excel-inspired interface for familiarity
- Offline functionality (no internet required)
- Clean, minimal UI with focus on productivity

## Technical Stack
- Frontend: React, TypeScript, Wouter (routing)
- Styling: Tailwind CSS, Shadcn UI
- Forms: React Hook Form + Zod validation
- Storage: Browser LocalStorage
- Backend: Minimal Express server (serves the app only)
