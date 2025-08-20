'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface DownloadLinks {
    windows: string;
    android: string;
    ios: string;
}

export default function AdminDownloadsPage() {
  const router = useRouter();
  const [downloadLinks, setDownloadLinks] = useState<DownloadLinks>({
    windows: '',
    android: '',
    ios: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Load existing download links
    loadDownloadLinks();
  }, []);

  const loadDownloadLinks = async () => {
    try {
      const response = await fetch('/api/downloads');
      if (response.ok) {
        const data = await response.json();
        setDownloadLinks(data);
      }
    } catch (error) {
      console.error('Error loading download links:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/downloads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(downloadLinks),
      });

      if (response.ok) {
        setMessage('Download links updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Error updating download links');
      }
    } catch (error) {
      setMessage('Error updating download links');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof DownloadLinks, value: string) => {
    setDownloadLinks(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Download Links Management</h1>
              <p className="text-gray-600 mt-2">Update download URLs for Miracle Software</p>
            </div>
             <button
              onClick={() => router.push('/admin')}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Back to Admin
             </button>
           </div>
                     </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Windows Download */}
                     <div>
                       <label className="block text-sm font-medium text-gray-700 mb-2">
                Windows Software Download URL
                       </label>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 text-xl">🖥️</span>
                     </div>
                       <input
                         type="url"
                  value={downloadLinks.windows}
                  onChange={(e) => handleInputChange('windows', e.target.value)}
                  placeholder="https://example.com/miracle-windows.exe"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                   </div>
                 </div>

            {/* Android Download */}
                     <div>
                       <label className="block text-sm font-medium text-gray-700 mb-2">
                Android App Download URL
                       </label>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 text-xl">📱</span>
                     </div>
                       <input
                  type="url"
                  value={downloadLinks.android}
                  onChange={(e) => handleInputChange('android', e.target.value)}
                  placeholder="https://play.google.com/store/apps/details?id=com.miracle.app"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
                   </div>
                 </div>

            {/* iOS Download */}
                     <div>
                       <label className="block text-sm font-medium text-gray-700 mb-2">
                iOS App Download URL
                       </label>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600 text-xl">🍎</span>
                 </div>
                     <input
                       type="url"
                  value={downloadLinks.ios}
                  onChange={(e) => handleInputChange('ios', e.target.value)}
                  placeholder="https://apps.apple.com/app/miracle-software/id123456789"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                     />
                   </div>
                 </div>

            {/* Submit Button */}
            <div className="flex items-center justify-between pt-6">
              <button
                type="submit"
                disabled={isLoading}
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? 'Updating...' : 'Update Download Links'}
              </button>
              
              {message && (
                <div className={`px-4 py-2 rounded-lg text-sm ${
                  message.includes('Error') 
                    ? 'bg-red-100 text-red-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {message}
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Preview Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Current Download Links</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-blue-600 text-sm">🖥️</span>
                </div>
                <h3 className="font-semibold text-gray-900">Windows</h3>
              </div>
              <p className="text-sm text-gray-600 break-all">
                {downloadLinks.windows || 'No URL set'}
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-green-600 text-sm">📱</span>
                </div>
                <h3 className="font-semibold text-gray-900">Android</h3>
              </div>
              <p className="text-sm text-gray-600 break-all">
                {downloadLinks.android || 'No URL set'}
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-purple-600 text-sm">🍎</span>
                </div>
                <h3 className="font-semibold text-gray-900">iOS</h3>
              </div>
              <p className="text-sm text-gray-600 break-all">
                {downloadLinks.ios || 'No URL set'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 