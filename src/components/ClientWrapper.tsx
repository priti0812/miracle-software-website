'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { updatePageTitle } from '@/lib/pageTitles';
import { registerServiceWorker, preloadResource } from '@/lib/performance';

export function ClientWrapper() {
  const pathname = usePathname();

  useEffect(() => {
    // Update page title when pathname changes
    updatePageTitle(pathname);
    
    // Register service worker for caching
    registerServiceWorker();
    
    // Preload critical resources
    preloadResource('/images/logo.jpg', 'image');
    preloadResource('/images/miracle2.jpg', 'image');
    preloadResource('/images/hero-background.jpg', 'image');
    preloadResource('/favicon.svg?v=2', 'image');
  }, [pathname]);
  
  return null;
}
