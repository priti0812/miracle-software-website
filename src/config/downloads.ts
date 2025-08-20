export const downloadConfig = {
  // Main software download links
  software: {
    windows: "https://download.rkitsoftware.com/MAutoBuild/MABuild/Download/Setup/miracle9070",
    android: "https://play.google.com/store/apps/details?id=com.rks.mreport",
    ios: "https://apps.apple.com/in/app/miracle-report/id1590797838",
  },
  
       // Brochure download links
     brochures: {
       miracleSoftware: "https://rkitsoftware.com/assets/pdf/brochure/Miracle.pdf",
       plyLaminatesTimber: "https://rkitsoftware.com/assets/pdf/brochure/Ply&Lamg.pdf",
       seedsPesticides: "https://rkitsoftware.com/assets/pdf/brochure/Seeds%20Pesticides.pdf",
       mobileBusiness: "https://rkitsoftware.com/assets/pdf/brochure/Mobile%20Shop.pdf",
       autoParts: "https://rkitsoftware.com/assets/pdf/brochure/Autoparts.pdf",
       accountantCA: "https://rkitsoftware.com/assets/pdf/brochure/CA_Flyer_2024.pdf",
       petrolPump: "https://rkitsoftware.com/assets/pdf/brochure/Petro.pdf",
       miracleMandi: "https://rkitsoftware.com/assets/pdf/brochure/Mandi.pdf",
       miracleTextiles: "https://rkitsoftware.com/assets/pdf/brochure/Textiles_Eng_Flyer_2024.pdf",
       miracleGinning: "https://rkitsoftware.com/assets/pdf/brochure/Gin.pdf",
       myInvestor: "https://www.rkitsoftware.com/assets/pdf/brochure/myinvestor.pdf",
       userGuide: "https://www.rkitsoftware.com/assets/pdf/brochure/User-Guide-Eng-Guj-Hin-2020_compressed.pdf",
     },
  
  // Version information
  versions: {
    windows: "9.7.0",
    android: "Latest",
    ios: "Latest",
  },
  
  // File sizes
  sizes: {
    windows: "35.1 MB",
    android: "15.2 MB",
    ios: "18.5 MB",
  }
};

// Helper function to get download URL
export const getDownloadUrl = (type: keyof typeof downloadConfig.software) => {
  return downloadConfig.software[type];
};

// Helper function to get version
export const getVersion = (type: keyof typeof downloadConfig.versions) => {
  return downloadConfig.versions[type];
};

// Helper function to get file size
export const getFileSize = (type: keyof typeof downloadConfig.sizes) => {
  return downloadConfig.sizes[type];
};
