'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { updatePageTitle } from '@/lib/pageTitles';

export function usePageTitle() {
  const pathname = usePathname();

  useEffect(() => {
    // Update page title when pathname changes
    updatePageTitle(pathname);
  }, [pathname]);

  return null;
}
