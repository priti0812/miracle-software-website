import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GlobalLoader from "@/components/GlobalLoader";
import ScrollToTop from "@/components/ScrollToTop";
import Breadcrumb from "@/components/Breadcrumb";
import { ClientWrapper } from "@/components/ClientWrapper";
import { seoConfig, localBusinessSchema, softwareSchema } from "@/lib/seo-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: seoConfig.home.title,
  description: seoConfig.home.description,
  keywords: seoConfig.home.keywords,
  authors: [{ name: "Aditya Technologies" }],
  creator: "Aditya Technologies",
  publisher: "Aditya Technologies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://adityatechnology.com'),
  alternates: {
    canonical: seoConfig.home.canonical,
  },
  openGraph: {
    title: seoConfig.home.title,
    description: seoConfig.home.description,
    url: seoConfig.home.canonical,
    siteName: 'Aditya Technologies',
    images: [
      {
        url: seoConfig.home.ogImage,
        width: 1200,
        height: 630,
        alt: 'Aditya Technologies - Miracle Software',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: seoConfig.home.title,
    description: seoConfig.home.description,
    images: [seoConfig.home.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-large.webp?v=1', sizes: '192x192 512x512', type: 'image/webp' },
      { url: '/favicon-large.jpg?v=1', sizes: '192x192 512x512', type: 'image/jpeg' },
      { url: '/favicon.webp?v=6', sizes: 'any', type: 'image/webp' },
      { url: '/favicon.jpg?v=6', sizes: 'any', type: 'image/jpeg' },
      { url: '/images-optimized/browser.webp?v=9', sizes: 'any', type: 'image/webp' },
      { url: '/images/browser.jpg?v=8', sizes: 'any', type: 'image/jpeg' },
    ],
    shortcut: '/favicon-large.webp?v=1',
    apple: [
      { url: '/favicon-large.webp?v=1', sizes: '180x180', type: 'image/webp' },
      { url: '/favicon-large.jpg?v=1', sizes: '180x180', type: 'image/jpeg' },
      { url: '/favicon.webp?v=6', sizes: 'any', type: 'image/webp' },
      { url: '/favicon.jpg?v=6', sizes: 'any', type: 'image/jpeg' },
      { url: '/images-optimized/browser.webp?v=9', sizes: 'any', type: 'image/webp' },
      { url: '/images/browser.jpg?v=8', sizes: 'any', type: 'image/jpeg' },
    ],
  },
  manifest: '/manifest.json',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#00194c' },
    { media: '(prefers-color-scheme: dark)', color: '#00194c' },
  ],
  category: 'technology',
  classification: 'Business Software',
  other: {
    'application-name': 'Aditya Technologies',
    'apple-mobile-web-app-title': 'Aditya Technologies',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'mobile-web-app-capable': 'yes',
    'msapplication-TileColor': '#00194c',
    'msapplication-config': '/browserconfig.xml',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preload critical resources */}
        <link rel="preload" href="/images/hero-background.jpg" as="image" />
        <link rel="preload" href="/images/logo.jpg" as="image" />
        <link rel="preload" href="/images/miracle2.jpg" as="image" />
        <link rel="preload" href="/favicon.svg?v=2" as="image" />
        <link rel="icon" href="/browser.svg" type="image" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Additional meta tags for better browser tab display */}
        <meta name="application-name" content="Aditya Technologies" />
        <meta name="apple-mobile-web-app-title" content="Aditya Technologies" />
        <meta name="msapplication-TileColor" content="#00194c" />
        <meta name="msapplication-TileImage" content="/icon-48.ico" />
        
        {/* Structured data for better search results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema)
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareSchema)
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClientWrapper />
        <GlobalLoader>
          <Breadcrumb />
          {children}
        </GlobalLoader>
        <ScrollToTop />
      </body>
    </html>
  );
}
