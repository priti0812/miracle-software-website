'use client';

import React, { useState, useEffect } from 'react';
import { FullScreenLoader } from './Loader';

interface GlobalLoaderProps {
  children: React.ReactNode;
}

export default function GlobalLoader({ children }: GlobalLoaderProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Show loader for 3 seconds to match FullScreenLoader's internal timing
    const timer = setTimeout(() => {
        setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <FullScreenLoader text="Loading Miracle Software..." />;
  }

  return <>{children}</>;
}
