'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navigation from '@/components/Navigation';

interface Download {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  category: string;
  downloads: number;
  lastUpdated: string;
}

interface Brochure {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  category: string;
  downloads: number;
  lastUpdated: string;
}

export default function EditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [item, setItem] = useState<Download | Brochure | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [type, setType] = useState<'download' | 'brochure'>('download');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    fileUrl: '',
    downloadUrl: ''
  });

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      setLoading(true);
      
      // Fetch downloads data
      const response = await fetch('/api/downloads', {
        headers: {
          'x-api-key': 'demo-key'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        
        // Find the item in downloads or brochures
        const downloadItem = data.downloads?.find((d: Download) => d.id === id);
        const brochureItem = data.brochures?.find((b: Brochure) => b.id === id);
        
        if (downloadItem) {
          setItem(downloadItem);
          setType('download');
          setFormData({
            title: downloadItem.title,
            description: downloadItem.description,
            category: downloadItem.category,
            fileUrl: downloadItem.fileUrl,
            downloadUrl: downloadItem.fileUrl // Use fileUrl as downloadUrl for now
          });
        } else if (brochureItem) {
          setItem(brochureItem);
          setType('brochure');
          setFormData({
            title: brochureItem.title,
            description: brochureItem.description,
            category: brochureItem.category,
            fileUrl: brochureItem.fileUrl,
            downloadUrl: brochureItem.fileUrl // Use fileUrl as downloadUrl for now
          });
        } else {
          setError('Item not found');
        }
      } else {
        setError('Failed to load item data');
      }
    } catch (error) {
      console.error('Error fetching item:', error);
      setError('Failed to load item data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!item) return;
    
    try {
      setSaving(true);
      
      const response = await fetch(`/api/downloads/${item.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'demo-key'
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(`Successfully updated ${type}: ${formData.title}`);
        router.push('/admin');
      } else {
        setError('Failed to update item. Please try again.');
      }
    } catch (error) {
      console.error('Error updating item:', error);
      setError('Failed to update item. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    router.push('/admin');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        <Navigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">Error</h3>
                <p className="mt-1 text-sm text-gray-500">{error || 'Item not found'}</p>
                <div className="mt-6">
                  <button
                    onClick={() => router.push('/admin')}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Edit {type === 'download' ? 'Software' : 'Brochure'}
                </h1>
                <p className="text-gray-600 mt-2">
                  Update the details for {item.title}
                </p>
              </div>
              <button
                onClick={handleCancel}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-red-800">{error}</span>
              </div>
            </div>
          )}

          {/* Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                  Category
                </label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select a category</option>
                  {type === 'download' ? (
                    <>
                      <option value="Billing">Billing</option>
                      <option value="Accounting">Accounting</option>
                      <option value="Business">Business</option>
                      <option value="ERP">ERP</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="software">Software</option>
                      <option value="miracle">Miracle</option>
                    </>
                  ) : (
                    <>
                      <option value="Software">Software</option>
                      <option value="Documentation">Documentation</option>
                      <option value="Construction">Construction</option>
                      <option value="Agriculture">Agriculture</option>
                      <option value="Technology">Technology</option>
                      <option value="Automotive">Automotive</option>
                      <option value="Services">Services</option>
                      <option value="Energy">Energy</option>
                      <option value="Textiles">Textiles</option>
                      <option value="Finance">Finance</option>
                    </>
                  )}
                </select>
              </div>

              {/* File Path */}
              <div>
                <label htmlFor="fileUrl" className="block text-sm font-medium text-gray-700">
                  File Path
                </label>
                <input
                  type="text"
                  id="fileUrl"
                  value={formData.fileUrl}
                  onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder={type === 'download' ? '/downloads/filename.exe' : '/brochures/filename.pdf'}
                  required
                />
                <p className="mt-1 text-sm text-gray-500">
                  Enter the file path (e.g., {type === 'download' ? '/downloads/filename.exe' : '/brochures/filename.pdf'})
                </p>
              </div>

              {/* Download URL/Link */}
              <div>
                <label htmlFor="downloadUrl" className="block text-sm font-medium text-gray-700">
                  Download URL/Link
                </label>
                <input
                  type="url"
                  id="downloadUrl"
                  value={formData.downloadUrl}
                  onChange={(e) => setFormData({ ...formData, downloadUrl: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://example.com/download/software.exe"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Enter the direct download link or URL for users to access
                </p>
                
                {/* URL Preview */}
                {formData.downloadUrl && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-green-900 mb-1">Download Link:</p>
                      <a
                        href={formData.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-green-700 break-all hover:text-green-900 underline"
                      >
                        {formData.downloadUrl}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Current Stats */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Current Statistics</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Downloads:</span>
                    <span className="ml-2 font-medium">{item.downloads.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Updated:</span>
                    <span className="ml-2 font-medium">{item.lastUpdated}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 pt-6">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={`px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white ${
                    saving
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
                  }`}
                >
                  {saving ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </span>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
} 