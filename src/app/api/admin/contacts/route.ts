import { NextRequest, NextResponse } from 'next/server';
import { getAllContacts } from '@/lib/contact-persistence';

// Simple authentication check (in production, use proper JWT authentication)
function isAuthenticated(request: NextRequest): boolean {
  // For demo purposes, we'll use a simple header check
  // In production, implement proper JWT token validation
  const authHeader = request.headers.get('authorization');
  const apiKey = request.headers.get('x-api-key');
  
  // For now, allow access if either header is present
  // In production, validate against a proper authentication system
  return !!(authHeader || apiKey);
}

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    if (!isAuthenticated(request)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Unauthorized access',
          code: 'UNAUTHORIZED'
        },
        { status: 401 }
      );
    }

    // Get all contacts from persistent storage

    // Get all contacts
    const contacts = getAllContacts();

    // Return success response
    return NextResponse.json(
      {
        success: true,
        contacts,
        total: contacts.length,
        timestamp: new Date().toISOString()
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error fetching contacts:', error);

    // Handle specific errors
    if (error instanceof Error) {
      if (error.message.includes('file')) {
        return NextResponse.json(
          {
            success: false,
            error: 'Storage error. Please try again later.',
            code: 'STORAGE_ERROR'
          },
          { status: 503 }
        );
      }
    }

    // Generic error response
    return NextResponse.json(
      {
        success: false,
        error: 'An unexpected error occurred. Please try again later.',
        code: 'INTERNAL_ERROR'
      },
      { status: 500 }
    );
  }
}

// POST method for creating contacts (if needed)
export async function POST(request: NextRequest) {
  return NextResponse.json(
    {
      success: false,
      error: 'Method not allowed',
      code: 'METHOD_NOT_ALLOWED'
    },
    { status: 405 }
  );
} 