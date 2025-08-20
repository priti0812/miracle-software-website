# Miracle Software Website

A Next.js application for Miracle Accounting Software with admin dashboard and order management.

## Features

- **Home Page**: Hero section, features, pricing, statistics, and footer
- **Miracle9 Page**: Software downloads with pricing integration
- **Buy Page**: Interactive pricing with selectable options
- **Checkout Page**: Order processing with PostgreSQL storage
- **Admin Dashboard**: Contact management, downloads, brochures, software, and orders
- **Database**: PostgreSQL integration for order management

## Database Setup

### PostgreSQL Configuration

1. Install PostgreSQL on your system
2. Create a database named `miracle_software`
3. Set up environment variables in `.env.local`:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/miracle_software
```

Replace `username`, `password`, and other details with your actual PostgreSQL credentials.

### Database Schema

The application automatically creates the following tables:

- **orders**: Stores all purchase details including customer info, product details, payment info, and order status

## Installation

   ```bash
   npm install
   ```

## Development

```bash
npm run dev
   ```

## Production

```bash
npm run build
npm start
```

## Admin Access

Access the admin dashboard at `/admin` to manage:
- Contact messages
- Download links
- Brochures
- Software items
- Orders

## Order Management

When users complete a purchase:
1. Order details are saved to PostgreSQL database
2. Admin can view and manage orders at `/admin/orders`
3. Order status can be updated (pending, confirmed, processing, completed, cancelled)
4. Payment status is tracked (pending, completed, failed)

## Environment Variables

Required environment variables:
- `DATABASE_URL`: PostgreSQL connection string
