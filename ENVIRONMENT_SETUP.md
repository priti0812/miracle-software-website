# 🚀 Environment Setup for Production Launch

## Required Environment Variables

Create a `.env.local` file in your project root with these variables:

```env
# Database Configuration
DB_USER=your_db_username
DB_HOST=your_db_host
DB_NAME=miracle_software
DB_PASSWORD=your_db_password
DB_PORT=5432

# Production Settings
NODE_ENV=production

# Domain Configuration
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Admin Configuration
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=secure_password

# Payment Gateway (if using)
PAYMENT_GATEWAY_KEY=your_payment_key
PAYMENT_GATEWAY_SECRET=your_payment_secret

# Email Configuration (if using)
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password

# Analytics (optional)
GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
GOOGLE_TAG_MANAGER_ID=GTM_ID
```

## Production Database Setup

1. **Set up PostgreSQL database** on your hosting provider
2. **Create database** named `miracle_software`
3. **Update environment variables** with your database credentials
4. **Test database connection** before deployment

## Domain Configuration

1. **Purchase domain** (e.g., adityatechnology.com)
2. **Configure DNS** to point to your hosting provider
3. **Set up SSL certificate** for HTTPS
4. **Update sitemap.xml** with your actual domain
5. **Update robots.txt** with your actual domain

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Database connection tested
- [ ] Domain DNS configured
- [ ] SSL certificate installed
- [ ] Production build tested
- [ ] Payment gateway configured
- [ ] Email system configured
- [ ] Analytics tracking set up
- [ ] Legal pages added
- [ ] Contact information verified
