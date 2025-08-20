import { NextRequest, NextResponse } from 'next/server';
import { resetOrderNumbers } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    await resetOrderNumbers();
    
    return NextResponse.json({ 
      success: true, 
      message: 'Order numbers reset successfully. Next order will start from ORD-000001'
    });
  } catch (error) {
    console.error('Error resetting order numbers:', error);
    return NextResponse.json({ error: 'Failed to reset order numbers' }, { status: 500 });
  }
}
