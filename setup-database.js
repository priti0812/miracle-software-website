#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Miracle Software Database Setup');
console.log('=====================================\n');

// Check if .env.local exists
const envPath = path.join(process.cwd(), '.env.local');
const envExists = fs.existsSync(envPath);

if (!envExists) {
  console.log('📝 Creating .env.local file...');
  
  const envContent = `# Database Configuration
DB_USER=postgres
DB_HOST=localhost
DB_NAME=miracle_software
DB_PASSWORD=password
DB_PORT=5432

# Environment
NODE_ENV=development
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env.local file created successfully!');
} else {
  console.log('✅ .env.local file already exists');
}

console.log('\n📋 Setup Instructions:');
console.log('1. Install PostgreSQL if not already installed:');
console.log('   - Windows: Download from https://www.postgresql.org/download/windows/');
console.log('   - macOS: brew install postgresql');
console.log('   - Linux: sudo apt-get install postgresql postgresql-contrib');
console.log('\n2. Start PostgreSQL service:');
console.log('   - Windows: PostgreSQL service should start automatically');
console.log('   - macOS: brew services start postgresql');
console.log('   - Linux: sudo systemctl start postgresql');
console.log('\n3. Create database:');
console.log('   - Connect to PostgreSQL: psql -U postgres');
console.log('   - Create database: CREATE DATABASE miracle_software;');
console.log('   - Exit: \\q');
console.log('\n4. Update .env.local with your actual database credentials');
console.log('\n5. Test the connection by running: npm run dev');
console.log('\n6. Visit http://localhost:3000/contact to test the form');

console.log('\n🔗 Quick Links:');
console.log('- Contact Form: http://localhost:3000/contact');
console.log('- Admin Panel: http://localhost:3000/admin/contacts');
console.log('- API Health Check: http://localhost:3000/api/contact');

console.log('\n📚 For more details, see DATABASE_SETUP.md'); 