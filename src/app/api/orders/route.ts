import { NextRequest, NextResponse } from 'next/server';
import { createOrder, getAllOrders, initDatabase } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    await initDatabase();
    
    const orderData = await request.json();
    
    // Validate required fields
    if (!orderData.name || !orderData.email || !orderData.phone || !orderData.country || 
        !orderData.state || !orderData.city || !orderData.zip_code || !orderData.product_title) {
      return NextResponse.json({ error: 'Required fields missing' }, { status: 400 });
    }
    
    // Create order in database
    const savedOrder = await createOrder(orderData);
    
    return NextResponse.json({ 
      success: true, 
      order: savedOrder,
      message: 'Order created successfully'
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

export async function GET() {
  try {
    console.log('Initializing database...');
    await initDatabase();
    console.log('Database initialized successfully');
    
    console.log('Fetching orders...');
    const orders = await getAllOrders();
    console.log(`Fetched ${orders.length} orders successfully`);
    
    return NextResponse.json({ 
      success: true, 
      orders 
    });
  } catch (error) {
    console.error('Error in GET /api/orders:', error);
    
    // Check if it's a database connection error
    if (error instanceof Error) {
      if (error.message.includes('ECONNREFUSED') || error.message.includes('Connection refused')) {
        return NextResponse.json({ 
          error: 'Database connection failed. Please check if PostgreSQL is running.' 
        }, { status: 500 });
      }
      
      if (error.message.includes('password authentication failed')) {
        return NextResponse.json({ 
          error: 'Database authentication failed. Please check your database credentials.' 
        }, { status: 500 });
      }
      
      if (error.message.includes('database "miracle_software" does not exist')) {
        return NextResponse.json({ 
          error: 'Database "miracle_software" does not exist. Please create the database first.' 
        }, { status: 500 });
      }
    }
    
    return NextResponse.json({ 
      error: 'Failed to fetch orders',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
