import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Import mock database functions
    const { getAllMockContacts } = await import('@/lib/mock-db');
    
    // Get all contacts from mock database
    const contacts = await getAllMockContacts();
    
    return NextResponse.json({
      success: true,
      contacts,
      total: contacts.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Debug endpoint error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
} 