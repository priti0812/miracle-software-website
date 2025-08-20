import { NextRequest, NextResponse } from 'next/server';
import { loadDownloadData, saveDownloadData } from '@/lib/data-persistence';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, type } = body;

    if (!id || !type) {
      return NextResponse.json(
        { error: 'Missing required fields: id, type' },
        { status: 400 }
      );
    }

    const data = loadDownloadData();
    
    if (type === 'download') {
      const download = data.downloads.find((d: any) => d.id === id);
      if (download) {
        download.downloads += 1;
      }
    } else if (type === 'brochure') {
      const brochure = data.brochures.find((b: any) => b.id === id);
      if (brochure) {
        brochure.downloads += 1;
      }
    }

    const success = saveDownloadData(data);
    
    if (success) {
      return NextResponse.json({ 
        message: 'Download tracked successfully',
        updated: true 
      });
    } else {
      return NextResponse.json(
        { error: 'Failed to update download count' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error tracking download:', error);
    return NextResponse.json(
      { error: 'Failed to track download' },
      { status: 500 }
    );
  }
} 