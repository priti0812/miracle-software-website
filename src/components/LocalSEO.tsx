'use client';

import { useEffect } from 'react';

interface LocalSEOProps {
  pageType: 'home' | 'about' | 'contact' | 'software' | 'download';
  customLocation?: string;
}

export default function LocalSEO({ pageType, customLocation = 'Surat' }: LocalSEOProps) {
  useEffect(() => {
    // Local SEO configuration for "Aditya Technologies" and "Miracle Software Dealer"
    const localSEOConfig = {
      home: {
        title: `Aditya Technologies - Miracle Software Dealer in ${customLocation} | Best Accounting Software Dealer`,
        description: `Aditya Technologies is the leading Miracle Software Dealer in ${customLocation}, Gujarat. Professional Miracle Accounting Software dealer with 1000+ satisfied customers. Call +91-91735 55942 for demo.`,
        keywords: `Aditya Technologies, Aditya Technologies ${customLocation}, Miracle Software Dealer, Miracle Software Dealer ${customLocation}, Miracle Accounting Software Dealer, Aditya Technologies Miracle Dealer, Miracle Software Dealer Gujarat, Aditya Technologies Gujarat`,
      },
      about: {
        title: `About Aditya Technologies - Miracle Software Dealer in ${customLocation}, Gujarat`,
        description: `About Aditya Technologies - Leading Miracle Software Dealer in ${customLocation}, Gujarat since 2010. Trusted by 1000+ businesses for professional Miracle Accounting Software solutions.`,
        keywords: `About Aditya Technologies, Aditya Technologies ${customLocation}, Miracle Software Dealer, Miracle Software Dealer ${customLocation}, Aditya Technologies Miracle Dealer, About Aditya Technologies ${customLocation}, Miracle Software Dealer Gujarat, Aditya Technologies Gujarat`,
      },
      contact: {
        title: `Contact Aditya Technologies - Miracle Software Dealer in ${customLocation}, Gujarat`,
        description: `Contact Aditya Technologies - Miracle Software Dealer in ${customLocation}. Get demo, support, and installation for Miracle Accounting Software. Call +91-91735 55942 or visit our office in ${customLocation}, Gujarat.`,
        keywords: `Contact Aditya Technologies, Aditya Technologies Contact, Aditya Technologies ${customLocation} Contact, Miracle Software Dealer Contact, Miracle Software Dealer Contact ${customLocation}, Aditya Technologies Miracle Dealer Contact, Contact Aditya Technologies ${customLocation}`,
      },
      software: {
        title: `Miracle Software Solutions - Aditya Technologies | Miracle Software Dealer in ${customLocation}`,
        description: `Complete Miracle Software solutions in ${customLocation} from Aditya Technologies - Miracle Software Dealer. Billing, ERP, Industry, and Lite software for businesses in ${customLocation}, Gujarat.`,
        keywords: `Miracle Software Solutions, Aditya Technologies Miracle Software, Miracle Software Dealer Solutions, Miracle Software Solutions ${customLocation}, Aditya Technologies ${customLocation} Software, Miracle Software Dealer ${customLocation} Solutions`,
      },
      download: {
        title: `Download Miracle Software - Aditya Technologies | Miracle Software Dealer in ${customLocation}`,
        description: `Download Miracle Software free trial from Aditya Technologies - Miracle Software Dealer in ${customLocation}. Professional business software for businesses in ${customLocation}, Gujarat. Easy setup and support.`,
        keywords: `Download Miracle Software, Aditya Technologies Download, Miracle Software Dealer Download, Download Miracle Software ${customLocation}, Aditya Technologies ${customLocation} Download, Miracle Software Dealer ${customLocation} Download`,
      },
      buy: {
        title: `Buy Miracle Software - Aditya Technologies | Miracle Software Dealer in ${customLocation}`,
        description: `Buy Miracle Software from Aditya Technologies - Miracle Software Dealer in ${customLocation}. Professional pricing for billing, accounting, and business management software in ${customLocation}, Gujarat.`,
        keywords: `Buy Miracle Software, Aditya Technologies Buy, Miracle Software Dealer Buy, Buy Miracle Software ${customLocation}, Aditya Technologies ${customLocation} Buy, Miracle Software Dealer ${customLocation} Buy, Miracle Software Pricing ${customLocation}`,
      },
      quotation: {
        title: `Get Miracle Software Quotation - Aditya Technologies | Miracle Software Dealer in ${customLocation}`,
        description: `Get instant quotation for Miracle Software from Aditya Technologies - Miracle Software Dealer in ${customLocation}. Professional pricing and quotes for accounting software in ${customLocation}, Gujarat.`,
        keywords: `Miracle Software Quotation, Aditya Technologies Quotation, Miracle Software Dealer Quotation, Miracle Software Quote ${customLocation}, Aditya Technologies ${customLocation} Quotation, Miracle Software Dealer ${customLocation} Quotation`,
      }
    };

    const config = localSEOConfig[pageType];
    if (!config) return;

    // Update document title
    document.title = config.title;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', config.description);

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', config.keywords);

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

    updateOGTag('title', config.title);
    updateOGTag('description', config.description);
    updateOGTag('url', `https://adityatechnology.com`);
    updateOGTag('image', '/images/logo.jpg');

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

    updateTwitterTag('title', config.title);
    updateTwitterTag('description', config.description);
    updateTwitterTag('image', '/images/logo.jpg');

    // Add enhanced local business structured data
    const addLocalBusinessSchema = () => {
      // Remove existing structured data
      const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
      existingScripts.forEach(script => {
        if (script.textContent?.includes('LocalBusiness')) {
          script.remove();
        }
      });

      // Add enhanced local business schema
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `Aditya Technologies - Miracle Accounting Software Dealer in ${customLocation}`,
        "description": `Professional Miracle Accounting Software dealer in ${customLocation}, Gujarat. Leading provider of accounting and business software solutions.`,
        "url": "https://adityatechnology.com",
        "telephone": "+91-91735 55942",
        "email": "adityatechnologies9@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": customLocation,
          "addressRegion": "Gujarat",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "21.1702",
          "longitude": "72.8311"
        },
        "openingHours": "Mo-Fr 09:00-18:00",
        "priceRange": "₹₹",
        "areaServed": {
          "@type": "City",
          "name": customLocation
        },
        "serviceArea": {
          "@type": "City",
          "name": customLocation
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `Miracle Accounting Software Solutions in ${customLocation}`,
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "SoftwareApplication",
                "name": "Miracle Billing Software",
                "description": `Miracle Billing Software available in ${customLocation}`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "SoftwareApplication",
                "name": "Miracle Cloud ERP",
                "description": `Miracle Cloud ERP Software available in ${customLocation}`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "SoftwareApplication",
                "name": "Miracle Industry Software",
                "description": `Miracle Industry Software available in ${customLocation}`
              }
            }
          ]
        },
        "sameAs": [
          "https://facebook.com/adityatechnologies",
          "https://twitter.com/adityatech"
        ]
      });
      document.head.appendChild(script);
    };

    addLocalBusinessSchema();

    // Add FAQ schema for local searches
    const addFAQSchema = () => {
      const faqScript = document.createElement('script');
      faqScript.type = 'application/ld+json';
      faqScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
                 "mainEntity": [
           {
             "@type": "Question",
             "name": `Who is Aditya Technologies in ${customLocation}?`,
             "acceptedAnswer": {
               "@type": "Answer",
               "text": `Aditya Technologies is the leading Miracle Software Dealer in ${customLocation}, Gujarat. We are authorized dealers of Miracle Accounting Software with 1000+ satisfied customers since 2010.`
             }
           },
           {
             "@type": "Question",
             "name": `Where can I buy Miracle Software in ${customLocation}?`,
             "acceptedAnswer": {
               "@type": "Answer",
               "text": `Aditya Technologies is the authorized Miracle Software Dealer in ${customLocation}. We provide demo, installation, and support services. Call +91-91735 55942 for more information.`
             }
           },
           {
             "@type": "Question",
             "name": `Is Miracle Software available in ${customLocation}?`,
             "acceptedAnswer": {
               "@type": "Answer",
               "text": `Yes, Miracle Software is available in ${customLocation} through Aditya Technologies - Miracle Software Dealer. We offer all versions including Billing, Cloud ERP, Industry, and Lite software.`
             }
           },
           {
             "@type": "Question",
             "name": `How much does Miracle Software cost in ${customLocation}?`,
             "acceptedAnswer": {
               "@type": "Answer",
               "text": `Miracle Software pricing in ${customLocation} varies based on the version and features. Contact Aditya Technologies - Miracle Software Dealer at +91-91735 55942 for current pricing and free demo.`
             }
           },
           {
             "@type": "Question",
             "name": `How to contact Aditya Technologies in ${customLocation}?`,
             "acceptedAnswer": {
               "@type": "Answer",
               "text": `You can contact Aditya Technologies - Miracle Software Dealer in ${customLocation} by calling +91-91735 55942 or visiting our office in ${customLocation}, Gujarat. We provide demo, support, and installation services.`
             }
           }
         ]
      });
      document.head.appendChild(faqScript);
    };

    addFAQSchema();

  }, [pageType, customLocation]);

  return null; // This component doesn't render anything
}
