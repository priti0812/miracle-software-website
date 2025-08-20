// Page title management utility

export interface PageTitle {
  title: string;
  description?: string;
}

export const pageTitles: Record<string, PageTitle> = {
  // Main pages
  '/': {
    title: 'Aditya Technologies - Miracle Accounting Software - Surat',
    description: 'Professional accounting software designed specifically for Indian MSME businesses'
  },
  '/about': {
    title: 'About Us - Aditya Technology',
    description: 'Learn about Aditya Technology and our mission to provide quality software solutions'
  },
  '/contact': {
    title: 'Contact Us - Aditya Technology',
    description: 'Get in touch with Aditya Technology for support and inquiries'
  },
  
  // Software pages
  '/miracle9': {
    title: 'Miracle9 Software - Download | Aditya Technology',
    description: 'Download Miracle9 accounting software - Professional solution for Indian MSME businesses'
  },
  '/miracle-cloud-erp': {
    title: 'Miracle Cloud ERP - Aditya Technology',
    description: 'Cloud-based ERP solution for modern businesses'
  },
  '/miracle-industry-software': {
    title: 'Miracle Industry Software - Aditya Technology',
    description: 'Specialized software solutions for industrial businesses'
  },
  '/miracle-standard-software': {
    title: 'Miracle Standard Software - Aditya Technology',
    description: 'Standard accounting software for small to medium businesses'
  },
  '/miracle-lite-software': {
    title: 'Miracle Lite Software - Aditya Technology',
    description: 'Lightweight accounting software for small businesses'
  },
  '/miracle-billing-software': {
    title: 'Miracle Billing Software - Aditya Technology',
    description: 'Professional billing and invoicing software'
  },
  '/new-software': {
    title: 'New Software - Aditya Technology',
    description: 'Latest software releases and updates from Aditya Technology'
  },
  '/version-upgrade': {
    title: 'Version Upgrade - Aditya Technology',
    description: 'Upgrade your existing Miracle software to the latest version'
  },
  
  // Purchase and download pages
  '/buy': {
    title: 'Buy Miracle Software - Aditya Technology',
    description: 'Purchase Miracle software with flexible pricing options'
  },
  '/checkout': {
    title: 'Checkout - Aditya Technology',
    description: 'Complete your purchase of Miracle software'
  },
  '/download': {
    title: 'Download Software - Aditya Technology',
    description: 'Download your purchased Miracle software'
  },
  '/brochure': {
    title: 'Brochures - Aditya Technology',
    description: 'Download product brochures and documentation'
  },
  '/quotation': {
    title: 'Get Quote - Aditya Technology',
    description: 'Request a custom quote for your business needs'
  },
  
  // User pages
  '/login': {
    title: 'Login - Aditya Technology',
    description: 'Access your Aditya Technology account'
  },
  '/register': {
    title: 'Register - Aditya Technology',
    description: 'Create a new account with Aditya Technology'
  },
  '/dashboard': {
    title: 'Dashboard - Aditya Technology',
    description: 'Manage your business with Miracle software dashboard'
  },
  
  // Admin pages
  '/admin': {
    title: 'Admin Dashboard - Aditya Technology',
    description: 'Administrative dashboard for managing Aditya Technology services'
  },
  '/admin/contacts': {
    title: 'Manage Contacts - Admin Dashboard',
    description: 'View and manage customer contact messages'
  },
  '/admin/downloads': {
    title: 'Manage Downloads - Admin Dashboard',
    description: 'Manage software download links and files'
  },
  '/admin/brochures': {
    title: 'Manage Brochures - Admin Dashboard',
    description: 'Upload and manage product brochures'
  },
  '/admin/software': {
    title: 'Manage Software - Admin Dashboard',
    description: 'Manage software products and versions'
  },
  '/admin/orders': {
    title: 'Manage Orders - Admin Dashboard',
    description: 'View and manage customer orders'
  },
  
  // Test pages
  '/test-loader': {
    title: 'Test Loader - Aditya Technology',
    description: 'Testing page for loader components'
  },
  '/test-contact': {
    title: 'Test Contact - Aditya Technology',
    description: 'Testing page for contact forms'
  }
};

// Function to get page title for a given path
export function getPageTitle(pathname: string): PageTitle {
  // Remove trailing slash for consistency
  const cleanPath = pathname.endsWith('/') && pathname !== '/' 
    ? pathname.slice(0, -1) 
    : pathname;
  
  return pageTitles[cleanPath] || {
    title: 'Aditya Technologies - Miracle Accounting Software - Surat',
    description: 'Professional accounting software designed specifically for Indian MSME businesses'
  };
}

// Function to update document title
export function updatePageTitle(pathname: string): void {
  if (typeof window === 'undefined') return; // SSR check
  
  const pageInfo = getPageTitle(pathname);
  document.title = pageInfo.title;
  
  // Update meta description if available
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && pageInfo.description) {
    metaDescription.setAttribute('content', pageInfo.description);
  }
}

// Function to get breadcrumb title (shorter version)
export function getBreadcrumbTitle(pathname: string): string {
  const pageInfo = getPageTitle(pathname);
  return pageInfo.title.split(' - ')[0]; // Remove company name for breadcrumbs
}

// Function to get page description
export function getPageDescription(pathname: string): string {
  const pageInfo = getPageTitle(pathname);
  return pageInfo.description || 'Professional accounting software designed specifically for Indian MSME businesses';
}
