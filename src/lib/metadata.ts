import { Metadata } from 'next';
import { getPageTitle } from './pageTitles';

export function generatePageMetadata(pathname: string): Metadata {
  const pageInfo = getPageTitle(pathname);
  
  return {
    title: pageInfo.title,
    description: pageInfo.description,
    openGraph: {
      title: pageInfo.title,
      description: pageInfo.description,
      url: `https://adityatechnology.com${pathname}`,
      siteName: 'Aditya Technology',
      images: [
        {
          url: '/logo-large.jpg',
          width: 1200,
          height: 630,
          alt: pageInfo.title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageInfo.title,
      description: pageInfo.description,
      images: ['/logo-large.jpg'],
    },
  };
}
