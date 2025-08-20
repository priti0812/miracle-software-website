import { NextRequest, NextResponse } from 'next/server';
import { updateContactStatus, deleteContact } from '@/lib/contact-persistence';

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

// Valid status values
const validStatuses = ['new', 'in-progress', 'completed', 'archived'];

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    // Validate ID parameter
    const id = parseInt(params.id);
    if (isNaN(id) || id <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid contact ID',
          code: 'INVALID_ID'
        },
        { status: 400 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { status } = body;

    // Validate status
    if (!status || typeof status !== 'string') {
      return NextResponse.json(
        {
          success: false,
          error: 'Status is required',
          code: 'MISSING_STATUS'
        },
        { status: 400 }
      );
    }

    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
          code: 'INVALID_STATUS'
        },
        { status: 400 }
      );
    }

    // Update contact status
    const result = updateContactStatus(id, status);

    // Check if contact was found and updated
    if (!result) {
      return NextResponse.json(
        {
          success: false,
          error: 'Contact not found',
          code: 'NOT_FOUND'
        },
        { status: 404 }
      );
    }

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Contact status updated successfully',
        data: {
          id: result.id,
          status: result.status,
          updatedAt: result.updated_at
        }
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error updating contact status:', error);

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

// GET method for fetching individual contact (if needed)
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json(
    {
      success: false,
      error: 'Method not allowed',
      code: 'METHOD_NOT_ALLOWED'
    },
    { status: 405 }
  );
}

// DELETE method for deleting contact
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    // Validate ID parameter
    const id = parseInt(params.id);
    if (isNaN(id) || id <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid contact ID',
          code: 'INVALID_ID'
        },
        { status: 400 }
      );
    }

    // Delete contact
    const success = deleteContact(id);

    if (!success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Contact not found',
          code: 'NOT_FOUND'
        },
        { status: 404 }
      );
    }

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Contact deleted successfully'
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error deleting contact:', error);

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