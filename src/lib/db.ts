import { Pool } from 'pg';

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'miracle_software',
  password: process.env.DB_PASSWORD || '',
  port: parseInt(process.env.DB_PORT || '5432'),
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

export interface Order {
  id: string;
  order_number: string;
  customer_id?: string;
  name: string;
  firm_name?: string;
  gstin?: string;
  country: string;
  state: string;
  city: string;
  zip_code: string;
  phone: string;
  email: string;
  remark?: string;
  product_title: string;
  product_type: 'single' | 'multi';
  quantity: number;
  unit_price: number;
  subtotal: number;
  cgst: number;
  sgst: number;
  total_amount: number;
  payment_method: 'upi' | 'card';
  payment_status: 'pending' | 'completed' | 'failed';
  upi_id?: string;
  transaction_id?: string;
  order_status: 'pending' | 'confirmed' | 'processing' | 'completed' | 'cancelled';
  category: 'new' | 'other';
  created_at: Date;
  updated_at: Date;
}

export async function initDatabase() {
  console.log('Attempting to connect to database...');
  console.log('Database config:', {
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'miracle_software',
    port: parseInt(process.env.DB_PORT || '5432'),
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
  });
  
  const client = await pool.connect();
  try {
    console.log('Database connection successful, creating tables...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        order_number VARCHAR(50) UNIQUE NOT NULL,
        customer_id VARCHAR(100),
        name VARCHAR(255) NOT NULL,
        firm_name VARCHAR(255),
        gstin VARCHAR(50),
        country VARCHAR(100) NOT NULL,
        state VARCHAR(100) NOT NULL,
        city VARCHAR(100) NOT NULL,
        zip_code VARCHAR(20) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        email VARCHAR(255) NOT NULL,
        remark TEXT,
        product_title VARCHAR(255) NOT NULL,
        product_type VARCHAR(50) NOT NULL,
        quantity INTEGER DEFAULT 1,
        unit_price DECIMAL(10,2) NOT NULL,
        subtotal DECIMAL(10,2) NOT NULL,
        cgst DECIMAL(10,2) NOT NULL,
        sgst DECIMAL(10,2) NOT NULL,
        total_amount DECIMAL(10,2) NOT NULL,
        payment_method VARCHAR(50),
        payment_status VARCHAR(50) DEFAULT 'pending',
        upi_id VARCHAR(100),
        transaction_id VARCHAR(100),
        order_status VARCHAR(50) DEFAULT 'pending',
        category VARCHAR(20) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Tables created/verified successfully');
  } catch (error) {
    console.error('Error in initDatabase:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function createOrder(orderData: Omit<Order, 'id' | 'order_number' | 'created_at' | 'updated_at'>): Promise<Order> {
  const client = await pool.connect();
  try {
    const orderNumber = await generateOrderNumber();
    const result = await client.query(
      `INSERT INTO orders (
        order_number, customer_id, name, firm_name, gstin, country, state, city, 
        zip_code, phone, email, remark, product_title, product_type, quantity, 
        unit_price, subtotal, cgst, sgst, total_amount, payment_method, 
        payment_status, upi_id, transaction_id, order_status, category
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, 
      $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26) RETURNING *`,
      [
        orderNumber,
        orderData.customer_id,
        orderData.name,
        orderData.firm_name,
        orderData.gstin,
        orderData.country,
        orderData.state,
        orderData.city,
        orderData.zip_code,
        orderData.phone,
        orderData.email,
        orderData.remark,
        orderData.product_title,
        orderData.product_type,
        orderData.quantity,
        orderData.unit_price,
        orderData.subtotal,
        orderData.cgst,
        orderData.sgst,
        orderData.total_amount,
        orderData.payment_method,
        orderData.payment_status,
        orderData.upi_id,
        orderData.transaction_id,
        orderData.order_status,
        orderData.category
      ]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
}

export async function getAllOrders(): Promise<Order[]> {
  console.log('Attempting to fetch all orders...');
  const client = await pool.connect();
  try {
    console.log('Executing SELECT query...');
    const result = await client.query('SELECT * FROM orders ORDER BY created_at DESC');
    console.log(`Successfully fetched ${result.rows.length} orders`);
    return result.rows;
  } catch (error) {
    console.error('Error in getAllOrders:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function getOrderById(id: number): Promise<Order | null> {
  const client = await pool.connect();
  try {
    const result = await client.query('SELECT * FROM orders WHERE id = $1', [id]);
    return result.rows[0] || null;
  } finally {
    client.release();
  }
}

export async function updateOrderStatus(id: number, status: string): Promise<Order | null> {
  const client = await pool.connect();
  try {
    const result = await client.query(
      'UPDATE orders SET order_status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0] || null;
  } finally {
    client.release();
  }
}

export async function resetOrderNumbers(): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('DELETE FROM orders');
    console.log('All orders cleared. Next order will start from ORD-000001');
  } finally {
    client.release();
  }
}

async function generateOrderNumber(): Promise<string> {
  const client = await pool.connect();
  try {
    // Get the count of existing orders to determine the next number
    const result = await client.query('SELECT COUNT(*) as count FROM orders');
    const nextNumber = (result.rows[0].count || 0) + 1;
    return `ORD-${nextNumber.toString().padStart(6, '0')}`;
  } finally {
    client.release();
  }
} 