# Database Setup Guide

## PostgreSQL Configuration

### 1. Install PostgreSQL
- **Windows**: Download from https://www.postgresql.org/download/windows/
- **macOS**: `brew install postgresql`
- **Linux**: `sudo apt-get install postgresql postgresql-contrib`

### 2. Create Database
```sql
CREATE DATABASE miracle_software;
```

### 3. Environment Variables
Create a `.env.local` file in the root directory with the following variables:

```env
# Database Configuration
DB_USER=postgres
DB_HOST=localhost
DB_NAME=miracle_software
DB_PASSWORD=your_password_here
DB_PORT=5432

# Environment
NODE_ENV=development
```

### 4. Install Dependencies
```bash
npm install
```

### 5. Initialize Database
The database tables will be automatically created when you first submit a contact form.

## Database Schema

### Contacts Table
```sql
CREATE TABLE contacts (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Indexes
- `idx_contacts_email` - For email lookups
- `idx_contacts_status` - For status filtering
- `idx_contacts_created_at` - For date-based queries

## API Endpoints

### POST /api/contact
Submit a contact form message.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "message": "Hello, I'm interested in your software."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your message! We will get back to you within 24 hours.",
  "data": {
    "id": 1,
    "submittedAt": "2024-01-01T12:00:00Z"
  }
}
```

### GET /api/contact
Health check endpoint.

## Features

- ✅ Form validation with real-time error feedback
- ✅ Rate limiting (5 requests per 15 minutes)
- ✅ Input sanitization and SQL injection prevention
- ✅ Connection pooling for optimal performance
- ✅ Comprehensive error handling
- ✅ Loading states and user feedback
- ✅ Responsive design with accessibility features

## Security Features

- Input validation and sanitization
- SQL injection prevention using parameterized queries
- Rate limiting to prevent abuse
- Environment variable configuration
- Connection pooling with proper error handling
- HTTPS enforcement in production

## Performance Optimizations

- Database connection pooling
- Indexed queries for faster lookups
- Async/await for non-blocking operations
- Efficient error handling
- Minimal API calls
- Optimized form validation 