'use client';

import { useEffect } from 'react';
import { seoConfig } from '@/lib/seo-config';

type PageType = keyof typeof seoConfig;

interface SEOProps {
  pageType: PageType;
  customTitle?: string;
  customDescription?: string;
  customKeywords?: string;
  customImage?: string;
}

export default function SEO({ 
  pageType, 
  customTitle, 
  customDescription, 
  customKeywords, 
  customImage 
}: SEOProps) {
  useEffect(() => {
    const config = seoConfig[pageType];
    
    if (!config) return;

    const title = customTitle || config.title;
    const description = customDescription || config.description;
    const keywords = customKeywords || config.keywords;
    const image = customImage || config.ogImage;

    // Update document title
    document.title = title;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords);

    // Update canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', config.canonical);

    // Update Open Graph tags
    const updateOGTag = (property: string, content: string) => {
      let ogTag = document.querySelector(`meta[property="og:${property}"]`);
      if (!ogTag) {
        ogTag = document.createElement('meta');
        ogTag.setAttribute('property', `og:${property}`);
        document.head.appendChild(ogTag);
      }
      ogTag.setAttribute('content', content);
    };

    updateOGTag('title', title);
    updateOGTag('description', description);
    updateOGTag('url', config.canonical);
    updateOGTag('image', image);

    // Update Twitter Card tags
    const updateTwitterTag = (name: string, content: string) => {
      let twitterTag = document.querySelector(`meta[name="twitter:${name}"]`);
      if (!twitterTag) {
        twitterTag = document.createElement('meta');
        twitterTag.setAttribute('name', `twitter:${name}`);
        document.head.appendChild(twitterTag);
      }
      twitterTag.setAttribute('content', content);
    };

    updateTwitterTag('title', title);
    updateTwitterTag('description', description);
    updateTwitterTag('image', image);

    // Add structured data for local business
    const addStructuredData = () => {
      // Remove existing structured data
      const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
      existingScripts.forEach(script => {
        if (script.textContent?.includes('LocalBusiness')) {
          script.remove();
        }
      });

      // Add new structured data
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Aditya Technologies",
        "description": "Professional Miracle Software dealer in Surat, Gujarat",
        "url": "https://adityatechnology.com",
        "telephone": "+91-91735 55942",
        "email": "adityatechnologies9@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Surat",
          "addressRegion": "Gujarat",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "21.1702",
          "longitude": "72.8311"
        },
        "openingHours": "Mo-Fr 09:00-18:00",
        "priceRange": "₹₹"
      });
      document.head.appendChild(script);
    };

    addStructuredData();

  }, [pageType, customTitle, customDescription, customKeywords, customImage]);

  return null; // This component doesn't render anything
}
