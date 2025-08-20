import fs from 'fs';
import path from 'path';

// Type definitions
interface DownloadItem {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  category: string;
  downloads: number;
  lastUpdated: string;
  permanent?: boolean;
  size: string;
  type: string;
}

interface BrochureItem {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  category: string;
  downloads: number;
  lastUpdated: string;
  permanent?: boolean;
  size: string;
  type: string;
}

interface DownloadData {
  downloads: DownloadItem[];
  brochures: BrochureItem[];
}

const dataPath = path.join(process.cwd(), 'data', 'downloads.json');
const backupPath = path.join(process.cwd(), 'data', 'downloads-backup.json');

// Default brochure data that will always be available
const defaultBrochures = [
  {
    "id": "b1",
    "title": "Miracle Software Brochure",
    "description": "Complete overview of Miracle Software solutions",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Miracle.pdf",
    "category": "Software",
    "downloads": 2340,
    "lastUpdated": "2024-01-18",
    "permanent": true,
    "size": "2.1 MB",
    "type": "PDF"
  },
  {
    "id": "b2",
    "title": "User Guide & Manual",
    "description": "Complete user guide for all Miracle products",
    "fileUrl": "https://www.rkitsoftware.com/assets/pdf/brochure/User-Guide-Eng-Guj-Hin-2020_compressed.pdf",
    "category": "Software",
    "downloads": 3456,
    "lastUpdated": "2023-12-15",
    "permanent": true,
    "size": "8.5 MB",
    "type": "PDF"
  },
  {
    "id": "b3",
    "title": "Ply & Laminates Timber",
    "description": "Specialized solution for timber and plywood businesses",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Ply&Lamg.pdf",
    "category": "Construction",
    "downloads": 890,
    "lastUpdated": "2024-01-10",
    "permanent": true,
    "size": "1.8 MB",
    "type": "PDF"
  },
  {
    "id": "b4",
    "title": "Seeds & Pesticides",
    "description": "Agricultural business management solution",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Seeds%20Pesticides.pdf",
    "category": "Agriculture",
    "downloads": 1234,
    "lastUpdated": "2024-01-05",
    "permanent": true,
    "size": "2.3 MB",
    "type": "PDF"
  },
  {
    "id": "b5",
    "title": "Mobile Business",
    "description": "Mobile shop and retail management solution",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Mobile%20Shop.pdf",
    "category": "Services",
    "downloads": 1567,
    "lastUpdated": "2024-01-12",
    "permanent": true,
    "size": "1.9 MB",
    "type": "PDF"
  },
  {
    "id": "b6",
    "title": "Auto Parts",
    "description": "Automotive parts business management",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Autoparts.pdf",
    "category": "Automotive",
    "downloads": 987,
    "lastUpdated": "2024-01-08",
    "permanent": true,
    "size": "2.0 MB",
    "type": "PDF"
  },
  {
    "id": "b7",
    "title": "Accountant CA",
    "description": "Chartered Accountant practice management",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/CA_Flyer_2024.pdf",
    "category": "Finance",
    "downloads": 2341,
    "lastUpdated": "2024-01-15",
    "permanent": true,
    "size": "1.7 MB",
    "type": "PDF"
  },
  {
    "id": "b8",
    "title": "Petrol Pump",
    "description": "Petrol pump and fuel station management",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Petro.pdf",
    "category": "Energy",
    "downloads": 1123,
    "lastUpdated": "2024-01-03",
    "permanent": true,
    "size": "1.6 MB",
    "type": "PDF"
  },
  {
    "id": "b9",
    "title": "Miracle Mandi",
    "description": "Agricultural mandi and market management",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Mandi.pdf",
    "category": "Agriculture",
    "downloads": 1456,
    "lastUpdated": "2024-01-07",
    "permanent": true,
    "size": "2.2 MB",
    "type": "PDF"
  },
  {
    "id": "b10",
    "title": "Miracle Textiles",
    "description": "Textile industry management solution",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Textiles_Eng_Flyer_2024.pdf",
    "category": "Textiles",
    "downloads": 1789,
    "lastUpdated": "2024-01-14",
    "permanent": true,
    "size": "2.8 MB",
    "type": "PDF"
  },
  {
    "id": "b11",
    "title": "Miracle Ginning",
    "description": "Cotton ginning industry management",
    "fileUrl": "https://rkitsoftware.com/assets/pdf/brochure/Gin.pdf",
    "category": "Agriculture",
    "downloads": 567,
    "lastUpdated": "2024-01-09",
    "permanent": true,
    "size": "1.5 MB",
    "type": "PDF"
  },
  {
    "id": "b12",
    "title": "My Investor",
    "description": "Investment and portfolio management solution",
    "fileUrl": "https://www.rkitsoftware.com/assets/pdf/brochure/myinvestor.pdf",
    "category": "Finance",
    "downloads": 2340,
    "lastUpdated": "2024-01-11",
    "permanent": true,
    "size": "2.4 MB",
    "type": "PDF"
  }
];

// Ensure data directory exists
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Load data with fallback to defaults
export function loadDownloadData() {
  try {
    ensureDataDirectory();
    
    if (fs.existsSync(dataPath)) {
      const data = fs.readFileSync(dataPath, 'utf8');
      const parsedData = JSON.parse(data);
      
      // Ensure brochures are always available
      if (!parsedData.brochures || parsedData.brochures.length === 0) {
        parsedData.brochures = defaultBrochures;
        saveDownloadData(parsedData);
      }
      
      // Ensure downloads are available (restore if missing)
      if (!parsedData.downloads || parsedData.downloads.length === 0) {
        console.log('Downloads array is empty, restoring from original data');
        // Restore the original downloads data - only miracle category
        const originalDownloads = [
          {
            "id": "8",
            "title": "Miracle 9.0",
            "description": "Latest version of Miracle Accounting Software for Windows",
            "fileUrl": "https://download.rkitsoftware.com/MAutoBuild/MABuild/Download/Setup/miracle9070",
            "category": "miracle",
            "downloads": 1250,
            "lastUpdated": "10-06-2025",
            "version": "7.0",
            "size": "35.1 MB",
            "platform": "Windows",
            "permanent": true
          },
          {
            "id": "9",
            "title": "Miracle Report (Android) *",
            "description": "Access your reports on the go with our Android application",
            "fileUrl": "https://play.google.com/store/apps/details?id=com.rks.mreport",
            "category": "miracle",
            "downloads": 890,
            "lastUpdated": "10-06-2025",
            "version": "Latest",
            "size": "15.2 MB",
            "platform": "Android",
            "permanent": true
          },
          {
            "id": "10",
            "title": "Miracle Report (IOS) *",
            "description": "Access your reports on the go with our iOS application",
            "fileUrl": "https://apps.apple.com/in/app/miracle-report/id1590797838",
            "category": "miracle",
            "downloads": 567,
            "lastUpdated": "10-06-2025",
            "version": "Latest",
            "size": "18.5 MB",
            "platform": "iOS",
            "permanent": true
          },
          {
            "id": "11",
            "title": "Miracle Billing Software",
            "description": "Complete billing and invoicing solution for businesses",
            "fileUrl": "https://download.rkitsoftware.com/MAutoBuild/MABuild/Download/Setup/miracle-billing",
            "category": "software",
            "downloads": 2340,
            "lastUpdated": "2024-01-20",
            "version": "3.2",
            "size": "28.5 MB",
            "platform": "Windows",
            "permanent": true
          },
          {
            "id": "12",
            "title": "Miracle Lite Software",
            "description": "Lightweight accounting solution for small businesses",
            "fileUrl": "https://download.rkitsoftware.com/MAutoBuild/MABuild/Download/Setup/miracle-lite",
            "category": "software",
            "downloads": 1890,
            "lastUpdated": "2024-01-18",
            "version": "2.1",
            "size": "22.3 MB",
            "platform": "Windows",
            "permanent": true
          },
          {
            "id": "13",
            "title": "Miracle Standard Software",
            "description": "Standard business management solution with advanced features",
            "fileUrl": "https://download.rkitsoftware.com/MAutoBuild/MABuild/Download/Setup/miracle-standard",
            "category": "software",
            "downloads": 1567,
            "lastUpdated": "2024-01-15",
            "version": "4.0",
            "size": "45.2 MB",
            "platform": "Windows",
            "permanent": true
          },
          {
            "id": "14",
            "title": "Miracle Industry Software",
            "description": "Comprehensive industrial management solution",
            "fileUrl": "https://download.rkitsoftware.com/MAutoBuild/MABuild/Download/Setup/miracle-industry",
            "category": "software",
            "downloads": 987,
            "lastUpdated": "2024-01-12",
            "version": "5.1",
            "size": "52.8 MB",
            "platform": "Windows",
            "permanent": true
          }
        ];
        parsedData.downloads = originalDownloads;
        saveDownloadData(parsedData);
      }
      
      // Ensure permanent miracle software is always available
      let miracleSoftwareUpdated = false;
      defaultMiracleSoftware.forEach(defaultSoftware => {
        const exists = parsedData.downloads.some((d: DownloadItem) => d.id === defaultSoftware.id);
        if (!exists) {
          parsedData.downloads.push(defaultSoftware);
          miracleSoftwareUpdated = true;
        }
      });
      
      if (miracleSoftwareUpdated) {
        saveDownloadData(parsedData);
      }
      
      // Filter out non-miracle and non-software category software for admin view
      // Keep both miracle and software category software
      const filteredDownloads = parsedData.downloads.filter((download: DownloadItem) => {
        return download.category === 'miracle' || download.category === 'software';
      });
      
      parsedData.downloads = filteredDownloads;
      
      return parsedData;
    } else {
      // Create default data file
      const defaultData = {
        downloads: [],
        brochures: defaultBrochures
      };
      saveDownloadData(defaultData);
      return defaultData;
    }
  } catch (error) {
    console.error('Error loading download data:', error);
    
    // Return default data if file is corrupted
    return {
      downloads: [],
      brochures: defaultBrochures
    };
  }
}

// Save data with backup
export function saveDownloadData(data: DownloadData) {
  try {
    ensureDataDirectory();
    
    // Create backup of existing data
    if (fs.existsSync(dataPath)) {
      fs.copyFileSync(dataPath, backupPath);
    }
    
    // Ensure brochures are never empty
    if (!data.brochures || data.brochures.length === 0) {
      data.brochures = defaultBrochures;
    }
    
    // Ensure permanent miracle software is never deleted
    if (data.downloads && data.downloads.length > 0) {
      defaultMiracleSoftware.forEach(defaultSoftware => {
        const exists = data.downloads.some((d: DownloadItem) => d.id === defaultSoftware.id);
        if (!exists) {
          data.downloads.push(defaultSoftware);
        }
      });
      
      // Filter out non-miracle and non-software category software
      data.downloads = data.downloads.filter((download: DownloadItem) => {
        return download.category === 'miracle' || download.category === 'software';
      });
    }
    
    // Save new data
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving download data:', error);
    
    // Try to restore from backup
    try {
      if (fs.existsSync(backupPath)) {
        fs.copyFileSync(backupPath, dataPath);
      }
    } catch (restoreError) {
      console.error('Error restoring from backup:', restoreError);
    }
    
    return false;
  }
}

// Get brochure by ID with fallback
export function getBrochureById(id: string) {
  const data = loadDownloadData();
  const brochure = data.brochures.find((b: BrochureItem) => b.id === id);
  
  if (brochure) {
    return brochure;
  }
  
  // Return default brochure if not found
  return defaultBrochures.find(b => b.id === id) || null;
}

// Default miracle software that will always be available
const defaultMiracleSoftware = [
  {
    "id": "8",
    "title": "Miracle 9.0",
    "description": "Latest version of Miracle Accounting Software for Windows",
    "fileUrl": "https://download.rkitsoftware.com/MAutoBuild/MABuild/Download/Setup/miracle9070",
    "category": "miracle",
    "downloads": 1250,
    "lastUpdated": "10-06-2025",
    "version": "7.0",
    "size": "35.1 MB",
    "platform": "Windows",
    "permanent": true
  },
  {
    "id": "9",
    "title": "Miracle Report (Android) *",
    "description": "Access your reports on the go with our Android application",
    "fileUrl": "https://play.google.com/store/apps/details?id=com.rks.mreport",
    "category": "miracle",
    "downloads": 890,
    "lastUpdated": "10-06-2025",
    "version": "Latest",
    "size": "15.2 MB",
    "platform": "Android",
    "permanent": true
  },
  {
    "id": "10",
    "title": "Miracle Report (IOS) *",
    "description": "Access your reports on the go with our iOS application",
    "fileUrl": "https://apps.apple.com/in/app/miracle-report/id1590797838",
    "category": "miracle",
    "downloads": 567,
    "lastUpdated": "10-06-2025",
    "version": "Latest",
    "size": "18.5 MB",
    "platform": "iOS",
    "permanent": true
  }
];

// Ensure all permanent brochures are available
export function ensurePermanentBrochures() {
  const data = loadDownloadData();
  let updated = false;
  
  // Add any missing default brochures
  defaultBrochures.forEach(defaultBrochure => {
    const exists = data.brochures.some((b: BrochureItem) => b.id === defaultBrochure.id);
    if (!exists) {
      data.brochures.push(defaultBrochure);
      updated = true;
    }
  });
  
  if (updated) {
    saveDownloadData(data);
  }
  
  return data;
}

// Ensure all permanent miracle software are available
export function ensurePermanentMiracleSoftware() {
  const data = loadDownloadData();
  let updated = false;
  
  // Add any missing default miracle software
  defaultMiracleSoftware.forEach(defaultSoftware => {
    const exists = data.downloads.some((d: DownloadItem) => d.id === defaultSoftware.id);
    if (!exists) {
      data.downloads.push(defaultSoftware);
      updated = true;
    }
  });
  
  // Filter to only keep miracle and software category software
  data.downloads = data.downloads.filter((download: DownloadItem) => {
    return download.category === 'miracle' || download.category === 'software';
  });
  
  if (updated) {
    saveDownloadData(data);
  }
  
  return data;
}
