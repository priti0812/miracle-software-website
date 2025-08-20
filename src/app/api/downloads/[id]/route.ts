import { NextRequest, NextResponse } from 'next/server';
import { loadDownloadData, saveDownloadData, getBrochureById } from '@/lib/data-persistence';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const data = loadDownloadData();
    
    // Search in both downloads and brochures
    const download = data.downloads.find((d: any) => d.id === id);
    const brochure = data.brochures.find((b: any) => b.id === id);
    
    if (download) {
      return NextResponse.json({ item: download, type: 'download' });
    } else if (brochure) {
      return NextResponse.json({ item: brochure, type: 'brochure' });
    } else {
      return NextResponse.json(
        { error: 'Item not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('Error in GET /api/downloads/[id]:', error);
    return NextResponse.json(
      { error: 'Failed to get item' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const data = loadDownloadData();
    
    // Update download
    const downloadIndex = data.downloads.findIndex((d: any) => d.id === id);
    if (downloadIndex !== -1) {
      data.downloads[downloadIndex] = { ...data.downloads[downloadIndex], ...body };
    } else {
      // Update brochure
      const brochureIndex = data.brochures.findIndex((b: any) => b.id === id);
      if (brochureIndex !== -1) {
        data.brochures[brochureIndex] = { ...data.brochures[brochureIndex], ...body };
      } else {
        return NextResponse.json(
          { error: 'Item not found' },
          { status: 404 }
        );
      }
    }
    
    const success = saveDownloadData(data);
    
    if (success) {
      return NextResponse.json({ message: 'Item updated successfully' });
    } else {
      return NextResponse.json(
        { error: 'Failed to update item' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in PUT /api/downloads/[id]:', error);
    return NextResponse.json(
      { error: 'Failed to update item' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const data = loadDownloadData();
    
    // Check if item is permanent before deleting
    const downloadItem = data.downloads.find((d: any) => d.id === id);
    const brochureItem = data.brochures.find((b: any) => b.id === id);
    
    if (downloadItem?.permanent || brochureItem?.permanent) {
      return NextResponse.json(
        { error: 'Cannot delete permanent items' },
        { status: 403 }
      );
    }
    
    // Delete from downloads
    const downloadIndex = data.downloads.findIndex((d: any) => d.id === id);
    if (downloadIndex !== -1) {
      data.downloads.splice(downloadIndex, 1);
    } else {
      // Delete from brochures
      const brochureIndex = data.brochures.findIndex((b: any) => b.id === id);
      if (brochureIndex !== -1) {
        data.brochures.splice(brochureIndex, 1);
      } else {
        return NextResponse.json(
          { error: 'Item not found' },
          { status: 404 }
        );
      }
    }
    
    const success = saveDownloadData(data);
    
    if (success) {
      return NextResponse.json({ message: 'Item deleted successfully' });
    } else {
      return NextResponse.json(
        { error: 'Failed to delete item' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in DELETE /api/downloads/[id]:', error);
    return NextResponse.json(
      { error: 'Failed to delete item' },
      { status: 500 }
    );
  }
} 