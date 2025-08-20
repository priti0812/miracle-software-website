'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

// Fallback function for navigation email
const showNavigationEmailFallback = () => {
  const email = 'adityatechnologies9@gmail.com';
  const message = `Email Client Not Found

Please choose an option:

1. Copy email to clipboard: ${email}
2. Open Gmail in browser
3. Open Outlook in browser
4. Manual email client

Click OK to copy email to clipboard.`;

  if (confirm(message)) {
    // Copy to clipboard
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        alert(`Email copied to clipboard: ${email}\n\nPlease paste this email address in your email client.`);
      }).catch(() => {
        alert(`Please manually send an email to: ${email}`);
      });
    } else {
      alert(`Please manually send an email to: ${email}`);
    }
  } else {
    // Show options
    const choice = prompt(`Choose an option:
1. Copy email to clipboard
2. Open Gmail
3. Open Outlook
4. Cancel

Enter 1, 2, 3, or 4:`);
    
    switch(choice) {
      case '1':
        if (navigator.clipboard) {
          navigator.clipboard.writeText(email).then(() => {
            alert(`Email copied to clipboard: ${email}`);
          });
        }
        break;
      case '2':
        window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + email, '_blank');
        break;
      case '3':
        window.open('https://outlook.live.com/mail/0/deeplink/compose?to=' + email, '_blank');
        break;
      default:
        alert(`Please manually send an email to: ${email}`);
    }
  }
};

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopSoftwareOpen, setIsDesktopSoftwareOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDownloadDropdownOpen, setIsDownloadDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentPath, setCurrentPath] = useState('');

  // Get current path
  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 5);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Combined Sticky Header */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'shadow-2xl backdrop-blur-md' : 'shadow-lg'}`}>
        {/* Contact Bar */}
        <div className="contact-bar text-white relative overflow-hidden" style={{ backgroundColor: '#00194c' }}>
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60"></div>
          
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
            <div className="flex justify-between items-center h-14 sm:h-12 text-xs sm:text-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-1 sm:space-y-0 sm:space-x-6 md:space-x-8">
                <a 
                  href="mailto:adityatechnologies9@gmail.com"
                  className="contact-email flex items-center space-x-2 hover:opacity-80 transition-all duration-300 cursor-pointer group"
                >
                  <div className="contact-icon w-6 h-6 bg-blue-600/20 rounded-full flex items-center justify-center group-hover:bg-blue-600/40 transition-all duration-300">
                    <svg className="w-3 h-3 text-blue-300 group-hover:text-blue-200 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  </div>
                  <span className="font-medium text-blue-100 group-hover:text-white transition-colors duration-300 text-xs hidden sm:inline">adityatechnologies9@gmail.com</span>
                  <span className="font-medium text-blue-100 group-hover:text-white transition-colors duration-300 text-xs sm:hidden">adityatechnologies9@gmail.com</span>
                </a>
                <a href="tel:+919173555942" className="contact-phone flex items-center space-x-2 hover:opacity-80 transition-all duration-300 cursor-pointer group">
                  <div className="contact-icon w-6 h-6 bg-green-600/20 rounded-full flex items-center justify-center group-hover:bg-green-600/40 transition-all duration-300">
                    <svg className="w-3 h-3 text-green-300 group-hover:text-green-200 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  </div>
                  <span className="font-medium text-green-100 group-hover:text-white transition-colors duration-300 text-xs hidden sm:inline">+91-91735 55942</span>
                  <span className="font-medium text-green-100 group-hover:text-white transition-colors duration-300 text-xs sm:hidden">+91-91735 55942</span>
                </a>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                {/* YouTube */}
                <button 
                  onClick={() => {
                    window.open('https://www.youtube.com/c/adityatech19', '_blank', 'noopener,noreferrer');
                  }}
                  className="social-icon group relative w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-12 bg-gradient-to-br from-red-600/20 to-red-800/20 hover:from-red-600/40 hover:to-red-800/40 border border-red-500/30 cursor-pointer"
                >
                  <svg className="w-3 h-3 text-red-300 group-hover:text-red-200 transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <div className="absolute inset-0 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>
                  <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-150 transition-all duration-300 -z-20"></div>
                </button>

                {/* Facebook */}
                <button 
                  onClick={() => {
                    window.open('https://www.facebook.com/AdityaTech19/', '_blank', 'noopener,noreferrer');
                  }}
                  className="social-icon group relative w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:-rotate-12 bg-gradient-to-br from-blue-600/20 to-blue-800/20 hover:from-blue-600/40 hover:to-blue-800/40 border border-blue-500/30 cursor-pointer"
                >
                  <svg className="w-3 h-3 text-blue-300 group-hover:text-blue-200 transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <div className="absolute inset-0 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>
                  <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-150 transition-all duration-300 -z-20"></div>
                </button>

                {/* Instagram */}
                <button 
                  onClick={() => {
                    window.open('https://www.instagram.com/miraclesurat/', '_blank', 'noopener,noreferrer');
                  }}
                  className="social-icon group relative w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:-rotate-12 bg-gradient-to-br from-purple-600/20 to-pink-600/20 hover:from-purple-600/40 hover:to-pink-600/40 border border-purple-500/30 cursor-pointer"
                >
                  <svg className="w-3 h-3 text-purple-300 group-hover:text-purple-200 transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>
                  <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-150 transition-all duration-300 -z-20"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className={`bg-white shadow-lg transition-all duration-500 ${isScrolled ? 'shadow-2xl backdrop-blur-md bg-white/95 border-b border-gray-200' : 'shadow-lg'}`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20 md:h-24">
              {/* Enhanced Logo Section - Left Side */}
              <div className="nav-logo-section flex items-center py-2 sm:py-3 flex-shrink-0 -ml-2 sm:-ml-8 md:-ml-12 lg:-ml-16 xl:-ml-20 2xl:-ml-24">
                <Link href="/" className="flex items-center">
                  <div className="relative">
                <Image
                  src="/images/logo.jpg"
                  alt="Aditya Technologies"
                  width={400}
                  height={120}
                      className="nav-logo h-6 sm:h-14 md:h-18 lg:h-20 xl:h-22 w-auto max-w-[80px] sm:max-w-[160px] md:max-w-[200px] lg:max-w-[220px] xl:max-w-[240px] object-contain"
                  priority
                  quality={85}
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                  style={{
                    maxHeight: '88px',
                    minHeight: '80px',
                    filter: 'brightness(1.1) contrast(1.1)',
                    mixBlendMode: 'multiply',
                    imageRendering: 'crisp-edges',
                    WebkitImageRendering: 'crisp-edges'
                  }}
                />
                  </div>
                  <div className="nav-divider mx-1 sm:mx-2 md:mx-3 w-0.5 h-6 sm:h-14 md:h-18 lg:h-20 xl:h-22 bg-gradient-to-b from-transparent via-blue-400 to-transparent rounded-full shadow-lg"></div>
                  <div className="px-1 sm:px-2 py-1 relative">
                  <Image
                    src="/images/miracle.jpg"
                    alt="Miracle Accounting Software"
                    width={300}
                    height={80}
                      className="nav-miracle-logo h-6 sm:h-12 md:h-16 lg:h-16 xl:h-18 w-auto max-w-[80px] sm:max-w-[130px] md:max-w-[160px] lg:max-w-[180px] xl:max-w-[200px] object-contain"
                    priority
                    quality={85}
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                    style={{
                      maxHeight: '72px',
                      minHeight: '64px',
                      filter: 'brightness(1.1) contrast(1.1)',
                      mixBlendMode: 'multiply',
                      imageRendering: 'crisp-edges',
                      WebkitImageRendering: 'crisp-edges'
                    }}
                  />
                </div>
              </Link>
            </div>

              {/* Enhanced Desktop Navigation Links - Center */}
              <div className="nav-links hidden xl:block flex-1">
                <div className="nav-links-container flex items-center justify-center space-x-1 xl:space-x-2">
                  <Link href="/" className="nav-link text-gray-700 hover:text-gray-900 px-3 xl:px-4 py-2.5 xl:py-3 text-sm xl:text-sm font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl relative group">
                    HOME
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-3/4"></div>
                </Link>
                  <Link href="/about" className="nav-link text-gray-700 hover:text-gray-900 px-3 xl:px-4 py-2.5 xl:py-3 text-sm xl:text-sm font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl relative group">
                  ABOUT
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-3/4"></div>
                </Link>
                  
                  {/* Desktop Softwares Menu */}
                  <div className="relative group"
                       onMouseEnter={() => setIsDropdownOpen(true)}
                       onMouseLeave={() => setIsDropdownOpen(false)}>
                  <button 
                      className="text-gray-700 hover:text-gray-900 px-3 xl:px-4 py-2.5 xl:py-3 text-sm xl:text-sm font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl flex items-center relative"
                  >
                    DESKTOP SOFTWARES
                      <svg className={`w-4 h-4 ml-1 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-3/4"></div>
                  </button>
                    <div className={`absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 transition-all duration-300 z-50 overflow-hidden ${
                    isDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                    }`} style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
                      <div className="py-3">
                        <div className="px-4 py-2 text-sm font-bold text-gray-600 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg mx-2 mb-2">
                          DESKTOP SOFTWARES
                        </div>
                        <a href="/miracle-billing-software" className="block px-6 py-4 text-sm text-gray-800 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 font-semibold transform hover:translate-x-2 hover:scale-[1.02] rounded-xl mx-2 relative group">
                          <span className="flex items-center">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                              </svg>
                            </div>
                            MIRACLE BILLING SOFTWARE
                          </span>
                        </a>
                        <a href="/miracle-lite-software" className="block px-6 py-4 text-sm text-gray-800 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-300 font-semibold transform hover:translate-x-2 hover:scale-[1.02] rounded-xl mx-2 relative group">
                          <span className="flex items-center">
                            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h6m0-10v3m-3-3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            MIRACLE LITE SOFTWARE
                          </span>
                        </a>
                        <a href="/miracle-standard-software" className="block px-6 py-4 text-sm text-gray-800 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 font-semibold transform hover:translate-x-2 hover:scale-[1.02] rounded-xl mx-2 relative group">
                          <span className="flex items-center">
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                              </svg>
                            </div>
                            MIRACLE STANDARD SOFTWARE
                          </span>
                        </a>
                        <a href="/miracle-industry-software" className="block px-6 py-4 text-sm text-gray-800 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 transition-all duration-300 font-semibold transform hover:translate-x-2 hover:scale-[1.02] rounded-xl mx-2 relative group">
                          <span className="flex items-center">
                            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                            </div>
                            MIRACLE INDUSTRY SOFTWARE
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <Link href="/miracle-cloud-erp" className="text-gray-700 hover:text-gray-900 px-3 xl:px-4 py-2.5 xl:py-3 text-sm xl:text-sm font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl relative group">
                  MIRACLE CLOUD ERP
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-3/4"></div>
                </Link>
                  {/* Download Menu */}
                  <div className="relative group"
                       onMouseEnter={() => setIsDownloadDropdownOpen(true)}
                       onMouseLeave={() => setIsDownloadDropdownOpen(false)}>
                    <button 
                        className="text-gray-700 hover:text-gray-900 px-3 xl:px-4 py-2.5 xl:py-3 text-sm xl:text-sm font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl flex items-center relative"
                    >
                      DOWNLOAD
                        <svg className={`w-4 h-4 ml-1 transition-transform duration-300 ${isDownloadDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-3/4"></div>
                    </button>
                      <div className={`absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 transition-all duration-300 z-50 overflow-hidden ${
                      isDownloadDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`} style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
                        <div className="py-3">
                          <div className="px-4 py-2 text-sm font-bold text-gray-600 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg mx-2 mb-2">
                            DOWNLOAD OPTIONS
                          </div>
                          <a href="/miracle9" className="block px-6 py-4 text-sm text-gray-800 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 font-semibold transform hover:translate-x-2 hover:scale-[1.02] rounded-xl mx-2 relative group">
                            <span className="flex items-center">
                              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              </div>
                              Miracle 9.0
                            </span>
                          </a>
                          <a href="/brochure" className="block px-6 py-4 text-sm text-gray-800 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-300 font-semibold transform hover:translate-x-2 hover:scale-[1.02] rounded-xl mx-2 relative group">
                            <span className="flex items-center">
                              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              </div>
                              Brochure
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>

                  <Link href="/contact" className="text-gray-700 hover:text-gray-900 px-3 xl:px-4 py-2.5 xl:py-3 text-sm xl:text-sm font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl relative group">
                  CONTACT
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-3/4"></div>
                </Link>
                </div>
              </div>

              {/* Enhanced BUY NOW Button - Right Side */}
              <div className="nav-buy-button hidden xl:block flex-shrink-0 -mr-6 lg:-mr-8 xl:-mr-10">
                <Link href="/buy" className="nav-buy-button-link relative inline-flex items-center px-4 xl:px-5 py-2 xl:py-2.5 rounded-lg text-sm xl:text-base font-bold text-white transition-all duration-500 hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 overflow-hidden group bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 hover:from-green-700 hover:via-blue-700 hover:to-purple-700 shadow-lg">
                  {/* Background Animation */}
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  {/* Content */}
                  <span className="relative z-10 flex items-center">
                    <svg className="w-3.5 h-3.5 xl:w-4 xl:h-4 mr-1 xl:mr-1.5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    BUY NOW
                    <svg className="w-3 h-3 xl:w-3.5 xl:h-3.5 ml-1 xl:ml-1.5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-purple-400/20 rounded-lg blur-sm group-hover:blur-md transition-all duration-500 scale-0 group-hover:scale-110"></div>
                </Link>
            </div>

            {/* Enhanced Mobile menu button */}
            <div className="xl:hidden flex items-center space-x-2 sm:space-x-3">
              {/* Buy Now Button for 1024px */}
              <Link href="/buy" className="mobile-nav-buy-button relative inline-flex items-center px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold text-white transition-all duration-500 hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 overflow-hidden group bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 hover:from-green-700 hover:via-blue-700 hover:to-purple-700 shadow-lg">
                {/* Background Animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {/* Content */}
                <span className="relative z-10 flex items-center">
                  <svg className="w-3.5 h-3.5 mr-1.5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  BUY NOW
                  <svg className="w-3 h-3 ml-1.5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-purple-400/20 rounded-lg blur-sm group-hover:blur-md transition-all duration-500 scale-0 group-hover:scale-110"></div>
              </Link>
              
              <button 
                className="mobile-menu-button text-gray-700 hover:text-gray-900 p-2 sm:p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300"
                onClick={() => {
                  console.log('Menu clicked, current state:', isMobileMenuOpen);
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                }}
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>

          {/* Enhanced Mobile menu with blur overlay */}
          <div className={`mobile-menu-overlay xl:hidden fixed inset-0 z-[9999] transition-all duration-500 ease-in-out ${
            isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}>
            {/* Blur background overlay */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-md" onClick={() => setIsMobileMenuOpen(false)}></div>
            
            {/* Mobile menu container */}
            <div className={`mobile-menu-container absolute top-0 left-0 right-0 bg-white/98 backdrop-blur-xl border-b border-gray-200/50 shadow-2xl transition-all duration-700 ease-out transform ${
              isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
            }`}>
              {/* Close button */}
              <div className="flex justify-end p-4">
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mobile-menu-close-button text-gray-600 hover:text-gray-900 p-2 rounded-xl hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 transition-all duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="px-4 sm:px-6 pb-6 sm:pb-8 space-y-3 sm:space-y-4">
                                <Link href="/" className="mobile-menu-link block text-gray-600 hover:text-gray-900 py-3 sm:py-4 px-4 sm:px-6 text-sm font-bold transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl transform hover:scale-105 hover:translate-x-2">
                  HOME
                </Link>
                <Link href="/about" className="mobile-menu-link block text-gray-600 hover:text-gray-900 py-4 px-6 text-sm font-bold transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl transform hover:scale-105 hover:translate-x-2">
                  ABOUT
                </Link>
                                <div className="space-y-3">
                  <button 
                    onClick={() => setIsDesktopSoftwareOpen(!isDesktopSoftwareOpen)}
                    className="mobile-menu-dropdown-header w-full flex items-center justify-between px-6 py-3 text-sm font-bold text-gray-600 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200/50 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 transition-all duration-300"
                  >
                    <span>DESKTOP SOFTWARES</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-300 ${isDesktopSoftwareOpen ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className={`mobile-menu-dropdown-content overflow-hidden transition-all duration-500 ease-in-out ${
                    isDesktopSoftwareOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="space-y-2 pl-6">
                      <Link href="/miracle-billing-software" className="mobile-menu-link block text-gray-700 hover:text-gray-900 px-6 py-3 text-base font-semibold hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl transition-all duration-300 transform hover:translate-x-3">
                        • Miracle Billing Software
                      </Link>
                      <Link href="/miracle-lite-software" className="mobile-menu-link block text-gray-700 hover:text-gray-900 px-6 py-3 text-base font-semibold hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 rounded-xl transition-all duration-300 transform hover:translate-x-3">
                        • Miracle Lite Software
                      </Link>
                      <Link href="/miracle-standard-software" className="mobile-menu-link block text-gray-700 hover:text-gray-900 px-6 py-3 text-base font-semibold hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-xl transition-all duration-300 transform hover:translate-x-3">
                        • Miracle Standard Software
                      </Link>
                      <Link href="/miracle-industry-software" className="mobile-menu-link block text-gray-700 hover:text-gray-900 px-6 py-3 text-base font-semibold hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 rounded-xl transition-all duration-300 transform hover:translate-x-3">
                        • Miracle Industry Software
                      </Link>
                    </div>
                  </div>
                </div>
                                <Link href="/miracle-cloud-erp" className="mobile-menu-link block text-gray-600 hover:text-gray-900 py-4 px-6 text-sm font-bold hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl transition-all duration-300 transform hover:scale-105 hover:translate-x-2">
                  MIRACLE CLOUD ERP
                </Link>
                                <div className="space-y-3">
                  <button 
                    onClick={() => setIsDownloadOpen(!isDownloadOpen)}
                    className="mobile-menu-dropdown-header w-full flex items-center justify-between px-6 py-3 text-sm font-bold text-gray-600 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200/50 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 transition-all duration-300"
                  >
                    <span>DOWNLOAD</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-300 ${isDownloadOpen ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className={`mobile-menu-dropdown-content overflow-hidden transition-all duration-500 ease-in-out ${
                    isDownloadOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="space-y-2 pl-6">
                      <Link href="/miracle9" className="mobile-menu-link block text-gray-700 hover:text-gray-900 px-6 py-3 text-base font-semibold hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl transition-all duration-300 transform hover:translate-x-3">
                        • Miracle 9.0
                      </Link>
                      <Link href="/brochure" className="mobile-menu-link block text-gray-700 hover:text-gray-900 px-6 py-3 text-base font-semibold hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 rounded-xl transition-all duration-300 transform hover:translate-x-3">
                        • Brochure
                      </Link>
                    </div>
                  </div>
                </div>
                                                <Link href="/contact" className="mobile-menu-link block text-gray-600 hover:text-gray-900 py-4 px-6 text-sm font-bold hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl transition-all duration-300 transform hover:scale-105 hover:translate-x-2">
                  CONTACT
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
      </div>
    </>
  );
} 