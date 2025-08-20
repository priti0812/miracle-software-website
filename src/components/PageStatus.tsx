'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getPageTitle } from '@/lib/pageTitles';

export function PageStatus() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const [currentTitle, setCurrentTitle] = useState('');

  useEffect(() => {
    // Show loading state when navigating
    setIsLoading(true);
    
    // Get the page title
    const pageInfo = getPageTitle(pathname);
    setCurrentTitle(pageInfo.title);
    
    // Update document title
    document.title = pageInfo.title;
    
    // Hide loading state after a short delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    // Update favicon to show loading state
    const favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement;
    const originalHref = favicon?.href;
    
    if (isLoading) {
      // You can change the favicon to a loading version here
      // For now, we'll just add a loading indicator to the title
      document.title = `⏳ Loading... - ${currentTitle}`;
    } else {
      document.title = currentTitle;
    }

    return () => {
      // Restore original favicon
      if (favicon && originalHref) {
        favicon.href = originalHref;
      }
    };
  }, [isLoading, currentTitle]);

  // This component doesn't render anything visible
  return null;
}

// Hook to manually update page status
export function usePageStatus() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const updateStatus = (newStatus: typeof status) => {
    setStatus(newStatus);
    
    // Update document title based on status
    const currentTitle = document.title.replace(/^[⏳✅❌]+\s*/, ''); // Remove status emoji
    
    switch (newStatus) {
      case 'loading':
        document.title = `⏳ Loading... - ${currentTitle}`;
        break;
      case 'success':
        document.title = `✅ ${currentTitle}`;
        // Remove success indicator after 2 seconds
        setTimeout(() => {
          document.title = currentTitle;
        }, 2000);
        break;
      case 'error':
        document.title = `❌ Error - ${currentTitle}`;
        // Remove error indicator after 3 seconds
        setTimeout(() => {
          document.title = currentTitle;
        }, 3000);
        break;
      default:
        document.title = currentTitle;
    }
  };

  return { status, updateStatus };
}
