import { NextRequest, NextResponse } from 'next/server';
import { loadDownloadData, saveDownloadData, ensurePermanentBrochures, ensurePermanentMiracleSoftware } from '@/lib/data-persistence';

export async function GET() {
  try {
    // Load data with fallback to defaults
    const data = loadDownloadData();
    
    // Ensure permanent miracle software is always available
    ensurePermanentMiracleSoftware();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in GET /api/downloads:', error);
    return NextResponse.json(
      { error: 'Failed to load download data' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    if (!body.downloads || !body.brochures) {
      return NextResponse.json(
        { error: 'Missing required fields: downloads, brochures' },
        { status: 400 }
      );
    }

    // Ensure permanent miracle software is preserved before saving
    ensurePermanentMiracleSoftware();

    // Save the download data
    const success = saveDownloadData(body);
    
    if (success) {
      return NextResponse.json({ message: 'Download data updated successfully' });
    } else {
      return NextResponse.json(
        { error: 'Failed to save download data' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in POST /api/downloads:', error);
    return NextResponse.json(
      { error: 'Failed to update download data' },
      { status: 500 }
    );
  }
} 