'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import LocalSEO from '@/components/LocalSEO';

const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return { ref, isVisible };
};

export default function MiracleIndustrySoftwarePage() {
  const featuresRef = useScrollAnimation();
  const industriesRef = useScrollAnimation();
  const ctaRef = useScrollAnimation();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations after page load
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LocalSEO pageType="software" customLocation="Surat" />
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-300 rounded-full opacity-20 animate-pulse delay-2000"></div>

        <div className="relative z-10 container mx-auto px-4 py-20">


          <div className="max-w-4xl mx-auto text-center">
            {/* Simple Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-12">
              <span className="mr-2">✨</span>
              <span>Industry-Specific Solutions</span>
            </div>

            {/* Simple Main Headline */}
            <h1 className="industry-hero-title text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              <span className="block mb-4">Miracle Industry Software</span>
              <span className="block industry-hero-subtitle text-2xl md:text-3xl font-light text-gray-300">Tailored Solutions for Every Industry</span>
            </h1>

            {/* Simple Description */}
            <p className="industry-hero-description text-lg md:text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              Comprehensive industry-specific software solutions designed to meet the unique needs of various sectors. From manufacturing to retail, we have specialized solutions for every business type.
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-800 ${isLoaded ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Link
                href="#industries"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl animate-glow"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('industries')?.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                  });
                }}
              >
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section ref={industriesRef.ref} id="industries" className={`py-16 md:py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden transition-all duration-1000 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23f3f4f6%22%20fill-opacity%3D%220.5%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            {/* Enhanced Badge */}
            <div className={`inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full text-sm font-bold mb-8 shadow-lg transform hover:scale-105 transition-all duration-300 transition-all duration-1000 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Industry Solutions
            </div>

            <h2 className={`industry-features-title text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6 leading-tight transition-all duration-1000 delay-200 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Industry-Specific Software Solutions
            </h2>
            <p className={`industry-features-description text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Tailored software solutions designed specifically for your industry needs. From manufacturing to retail, we have specialized solutions for every business type.
            </p>
          </div>

          {/* Industry Solutions Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-4 md:gap-6 lg:gap-8 mb-8 sm:mb-10 md:mb-12 lg:mb-16">
            {/* Manufacturing & Industrial */}
            <div className={`group relative bg-white rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-blue-200 overflow-hidden transition-all duration-1000 delay-200 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="industry-feature-card-title text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 group-hover:text-blue-700 transition-colors duration-300">Manufacturing & Industrial</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-xs sm:text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Chemical Industry Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Plastic Industry Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Textile Industry Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Ginning & Spinning Software</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Retail & Trading */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-green-200 overflow-hidden transition-all duration-1000 delay-400 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <h3 className="industry-feature-card-title text-xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors duration-300">Retail & Trading</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Electronics Business Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Mobile Shops & Accessories</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Garment & Cloth Shop Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Footwear & Shoe Shop Software</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Automotive & Hardware */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-purple-200 overflow-hidden transition-all duration-1000 delay-600 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-pink-400/20 to-rose-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="industry-feature-card-title text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-700 transition-colors duration-300">Automotive & Hardware</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Auto Parts Business Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Tyres & Tubes Business Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Machine Tools & Hardware</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Building Material Business</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Agriculture & Food */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-orange-200 overflow-hidden transition-all duration-1000 delay-800 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-orange-700 transition-colors duration-300">Agriculture & Food</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Agriculture Industry Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Cold Storage Warehouse Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">APMC & Marketing Yard Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Tea Merchant Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Dairy & Milk Processing Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Poultry & Egg Business Software</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Energy & Fuel */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-yellow-200 overflow-hidden transition-all duration-1000 delay-1000 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-yellow-700 transition-colors duration-300">Energy & Fuel</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Petrol Pump / Fuel Station Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Recycling & Scrap Yard Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Gas Agency & Distribution Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Solar Energy Business Software</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Professional Services */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-indigo-200 overflow-hidden transition-all duration-1000 delay-1200 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-purple-400/20 to-violet-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V6m8 0v2a2 2 0 00-2 2v8a2 2 0 002 2h2a2 2 0 002-2V8a2 2 0 00-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-indigo-700 transition-colors duration-300">Professional Services</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Accounting & Tax Services</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Legal Practice Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Consulting Services</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Architecture & Design</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Healthcare & Pharmaceuticals */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-green-200 overflow-hidden transition-all duration-1000 delay-1400 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-emerald-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors duration-300">Healthcare & Pharmaceuticals</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Medical Store & Pharmacy Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Hospital & Clinic Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Laboratory & Diagnostic Center</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Dental Clinic Software</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Education & Training */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-blue-200 overflow-hidden transition-all duration-1000 delay-1600 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-cyan-400/20 to-sky-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors duration-300">Education & Training</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">School & College Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Coaching Center Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Training Institute Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Library Management System</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Hospitality & Tourism */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-pink-200 overflow-hidden transition-all duration-1000 delay-1800 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600/5 to-rose-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-pink-400/20 to-rose-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-rose-400/20 to-red-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-pink-700 transition-colors duration-300">Hospitality & Tourism</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Hotel & Restaurant Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Travel Agency Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Banquet Hall Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Catering Business Software</span>
                  </li>
                </ul>
            </div>
          </div>

            {/* Construction & Real Estate */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-amber-200 overflow-hidden transition-all duration-1000 delay-2000 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-amber-400/20 to-orange-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-amber-700 transition-colors duration-300">Construction & Real Estate</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Construction Company Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Real Estate Agency Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Property Development Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Interior Design Business</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Transportation & Logistics */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-teal-200 overflow-hidden transition-all duration-1000 delay-2200 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-teal-400/20 to-cyan-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-cyan-400/20 to-sky-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-teal-700 transition-colors duration-300">Transportation & Logistics</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Transport Company Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Courier & Delivery Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Warehouse Management System</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Fleet Management Software</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Financial Services */}
            <div className={`group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-emerald-200 overflow-hidden transition-all duration-1000 delay-2400 ${industriesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-green-50 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-r from-emerald-400/20 to-green-400/20 rounded-full blur-lg group-hover:scale-150 transition-all duration-700"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 bg-gradient-to-r from-green-400/20 to-lime-400/20 rounded-full blur-md group-hover:scale-150 transition-all duration-700 delay-200"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-lg">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-emerald-700 transition-colors duration-300">Financial Services</h3>
                <ul className="space-y-3">
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Banking & Finance Software</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Insurance Management System</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Investment Portfolio Management</span>
                  </li>
                  <li className="flex items-center group/item">
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300"></span>
                    <span className="text-sm text-gray-700 group-hover/item:text-gray-900 font-medium transition-colors duration-300">Credit Union Software</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef.ref} id="contact" className={`py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white relative overflow-hidden transition-all duration-1000 ${ctaRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>

        {/* Floating Cartoon Elements */}
        <div className="absolute top-10 left-10 w-16 h-16 bg-yellow-400 rounded-full opacity-20 animate-bounce">
          <div className="w-full h-full flex items-center justify-center text-2xl">📞</div>
        </div>
        <div className="absolute top-20 right-20 w-12 h-12 bg-green-400 rounded-full opacity-20 animate-pulse delay-1000">
          <div className="w-full h-full flex items-center justify-center text-xl">💻</div>
        </div>
        <div className="absolute bottom-20 left-1/4 w-14 h-14 bg-pink-400 rounded-full opacity-20 animate-bounce delay-2000">
          <div className="w-full h-full flex items-center justify-center text-xl">🚀</div>
        </div>
        <div className="absolute bottom-10 right-1/3 w-10 h-10 bg-orange-400 rounded-full opacity-20 animate-pulse delay-1500">
          <div className="w-full h-full flex items-center justify-center text-lg">⭐</div>
        </div>

        {/* Animated Sparkles */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-white rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-yellow-300 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-pink-300 rounded-full animate-ping delay-1000"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          {/* Enhanced Badge */}
          <div className={`inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full text-sm font-bold mb-8 shadow-lg transform hover:scale-105 transition-all duration-300 animate-pulse transition-all duration-1000 ${ctaRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="mr-2">🎯</span>
            Ready to Transform Your Industry?
          </div>
          
          <h2 className={`industry-cta-title text-5xl md:text-6xl font-bold mb-6 leading-tight transition-all duration-1000 delay-200 ${ctaRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="block text-transparent bg-gradient-to-r from-yellow-300 via-white to-yellow-300 bg-clip-text animate-gradient-x">
              Experience Industry-Specific Solutions!
            </span>
          </h2>
          
          <p className={`industry-cta-description text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed opacity-90 transition-all duration-1000 delay-400 ${ctaRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            We&apos;re confident you&apos;ll appreciate our industry-specific features and tailored solutions for your business needs.
          </p>
          
          {/* Enhanced CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center transition-all duration-1000 delay-600 ${ctaRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Call Button */}
            <Link 
              href="tel:+919173555942" 
              className="group relative px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl overflow-hidden"
            >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <div className="relative z-10 flex items-center">
                <span className="hover:text-blue-700 transition-colors duration-300">Call Now: +91 91735 55942</span>
              </div>
            </Link>
            
            {/* Demo Button */}
            <Link 
              href="/contact" 
              className="group relative px-10 py-5 border-3 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-blue-600 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl overflow-hidden"
            >
              {/* Animated Border */}
              <div className="absolute inset-0 border-3 border-white rounded-2xl group-hover:border-transparent transition-all duration-500"></div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              
              <div className="relative z-10 flex items-center">
                <span>Schedule Demo</span>
              </div>
            </Link>
          </div>
          
          {/* Additional Info */}
          <div className={`mt-12 flex flex-col sm:flex-row gap-8 justify-center items-center text-sm opacity-80 transition-all duration-1000 delay-800 ${ctaRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center">
              <span className="mr-2 text-yellow-300">⚡</span>
              <span>Industry-Specific Features</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2 text-green-300">🛡️</span>
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2 text-blue-300">🎁</span>
              <span>Free Training</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-white py-20 relative overflow-hidden" style={{ backgroundColor: '#00194c' }}>
        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Left Section - Company Information & About Us */}
            <div className="space-y-8">
              {/* Logo */}
              <div className="flex items-center space-x-4">
                <div className="px-4 py-3 bg-white/15 backdrop-blur-md rounded-xl border border-white/25 shadow-lg hover:bg-white/20 transition-all duration-300">
          <Image
                    src="/images/logo.jpg"
                    alt="Aditya Technologies"
                    width={200}
                    height={60}
                    className="h-16 w-auto max-w-[200px] object-contain"
                    priority
                    style={{
                      maxHeight: '64px',
                      minHeight: '56px',
                      filter: 'brightness(1.2) contrast(1.2)',
                      mixBlendMode: 'normal'
                    }}
                  />
                </div>
                <div className="mx-2 w-px h-16 bg-gradient-to-b from-transparent via-gray-400 to-transparent"></div>
                  <div className="px-4 py-3 bg-white/15 backdrop-blur-md rounded-xl border border-white/25 shadow-lg hover:bg-white/20 transition-all duration-300">
          <Image
                       src="/images/miracle2.jpg"
                    alt="Miracle Accounting Software"
                       width={200}
                       height={60}
                       className="h-16 w-auto max-w-[200px] object-contain"
                    priority
                    style={{
                         maxHeight: '64px',
                         minHeight: '56px',
                         filter: 'brightness(1.1) contrast(1.1)',
                         mixBlendMode: 'normal'
                    }}
                  />
                </div>
              </div>
              
              {/* Company Description */}
              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed text-base">
                  We are a premium authorized dealer of Miracle Accounting Software, driven by innovation and backed by a team of experienced professionals.
              </p>
              
                <p className="text-gray-300 leading-relaxed text-base">
                  At Aditya Technologies, we specialize in delivering tailored accounting solutions and dedicated customer support. Our mission is to ensure that every client receives exceptional value, reliability, and seamless software experiences to help their business thrive.
              </p>
              </div>
              
              {/* About Us Button */}
              <Link href="/about" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                <span>About Us</span>
                <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            {/* Middle Section - Quick Menu & Our Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Quick Menu */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white mb-8 flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-lg flex items-center justify-center mr-4 shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-lg font-bold">Quick</div>
                    <div className="text-lg font-bold">Menu</div>
                  </div>
                </h3>
                <ul className="space-y-4">
                  {[
                    { name: 'About Us', href: '/about' },
                    { name: 'Miracle Desktop Softwares', href: '/miracle-billing-software' },
                    { name: 'Miracle Cloud Application', href: '/miracle-cloud-erp' },
                    { name: 'Download Miracle Software', href: '/miracle9#download' },
                    { name: 'Miracle Software FAQs', href: '/faqs' },
                    { name: 'Contact Us', href: '/contact' }
                  ].map((item, index) => (
                    <li key={index}>
                      <Link href={item.href} className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group py-1">
                        <svg className="w-4 h-4 text-blue-400 mr-4 group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        <span className="text-base font-medium group-hover:font-semibold transition-all duration-300">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Our Products */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white mb-8 flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg flex items-center justify-center mr-4 shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-lg font-bold">Our</div>
                    <div className="text-lg font-bold">Products</div>
                  </div>
                </h3>
                <ul className="space-y-4">
                  {[
                    { name: 'Miracle Billing Software', href: '/miracle-billing-software' },
                    { name: 'Miracle Lite Software', href: '/miracle-lite-software' },
                    { name: 'Miracle Standard Software', href: '/miracle-standard-software' },
                    { name: 'Miracle Industry Software', href: '/miracle-industry-software' },
                    { name: 'Miracle Cloud App', href: '/miracle-cloud-erp' }
                  ].map((item, index) => (
                    <li key={index}>
                      <Link href={item.href} className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group py-1">
                        <svg className="w-4 h-4 text-green-400 mr-4 group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        <span className="text-base font-medium group-hover:font-semibold transition-all duration-300">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
    </div>

            {/* Right Section - Contact Us */}
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-white mb-8 flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mr-4 shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-lg font-bold">Contact</div>
                  <div className="text-lg font-bold">Us</div>
                </div>
              </h3>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-blue-500/30 transition-all duration-300">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  </div>
                  <div className="text-gray-300 text-base leading-relaxed">
                    <div className="font-semibold text-white mb-1">Address</div>
                    <button 
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          const address = '206, Ram Nivas Complex, Above Mafatlal Shop, Opp. Geeta bakery, Mini bazar, Varachha Main Road, SURAT 395006';
                          const googleMapsUrl = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
                          window.open(googleMapsUrl, '_blank');
                        }
                      }}
                      className="hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer leading-relaxed"
                    >
                    206, Ram Nivas Complex , Above Mafatlal Shop , Opp. Geeta bakery , Mini bazar , Varachha Main Road, SURAT 395006.
                    </button>
                  </div>
                </div>

                {/* Sales Phone */}
                <div className="flex items-center group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-green-500/30 transition-all duration-300">
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  </div>
                  <div className="text-gray-300 text-base">
                    <div className="font-semibold text-white mb-1">Sales</div>
                    <div className="space-y-1">
                      <button 
                        onClick={() => {
                          if (typeof window !== 'undefined') {
                            // Check if it's a mobile device
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            
                            if (isMobile) {
                              // On mobile, use tel: protocol
                              window.location.href = 'tel:+919173555942';
                            } else {
                              // On desktop, try to copy to clipboard first
                              if (navigator.clipboard && window.isSecureContext) {
                                navigator.clipboard.writeText('+919173555942').then(() => {
                                  alert('Phone number copied to clipboard: +919173555942\n\nYou can now paste it into your calling app or dial it directly.');
                                }).catch(() => {
                                  alert('Phone number: +919173555942\n\nPlease copy this number and use it in your calling app.\n\nAlternate number: +91 80005 13252');
                                });
                              } else {
                                alert('Phone number: +919173555942\n\nPlease copy this number and use it in your calling app.\n\nAlternate number: +91 80005 13252');
                              }
                            }
                          }
                        }}
                        className="block hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer"
                      >
                        +91 91735 55942
                      </button>
                      <button 
                        onClick={() => {
                          if (typeof window !== 'undefined') {
                            // Check if it's a mobile device
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            
                            if (isMobile) {
                              // On mobile, use tel: protocol
                              window.location.href = 'tel:+918000513252';
                            } else {
                              // On desktop, try to copy to clipboard first
                              if (navigator.clipboard && window.isSecureContext) {
                                navigator.clipboard.writeText('+918000513252').then(() => {
                                  alert('Phone number copied to clipboard: +918000513252\n\nYou can now paste it into your calling app or dial it directly.');
                                }).catch(() => {
                                  alert('Phone number: +918000513252\n\nPlease copy this number and use it in your calling app.\n\nAlternate number: +91 91735 55942');
                                });
                              } else {
                                alert('Phone number: +918000513252\n\nPlease copy this number and use it in your calling app.\n\nAlternate number: +91 91735 55942');
                              }
                            }
                          }
                        }}
                        className="block hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer"
                      >
                        +91 80005 13252
                      </button>
                    </div>
                  </div>
                </div>

                {/* Support Phone */}
                <div className="flex items-center group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-purple-500/30 transition-all duration-300">
                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                  </svg>
                  </div>
                  <div className="text-gray-300 text-base">
                    <div className="font-semibold text-white mb-1">Support</div>
                    <div className="space-y-1">
                      <button 
                        onClick={() => {
                          if (typeof window !== 'undefined') {
                            // Check if it's a mobile device
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            
                            if (isMobile) {
                              // On mobile, use tel: protocol
                              window.location.href = 'tel:+917573990004';
                            } else {
                              // On desktop, try to copy to clipboard first
                              if (navigator.clipboard && window.isSecureContext) {
                                navigator.clipboard.writeText('+917573990004').then(() => {
                                  alert('Support number copied to clipboard: +91 75739 90004\n\nYou can now paste it into your calling app or dial it directly.');
                                }).catch(() => {
                                  alert('Support number: +91 75739 90004\n\nPlease copy this number and use it in your calling app.\n\nAlternate support number: +91 75739 90005');
                                });
                              } else {
                                alert('Support number: +91 75739 90004\n\nPlease copy this number and use it in your calling app.\n\nAlternate support number: +91 75739 90005');
                              }
                            }
                          }
                        }}
                        className="block hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer"
                      >
                        +91 75739 90004
                      </button>
                      <button 
                        onClick={() => {
                          if (typeof window !== 'undefined') {
                            // Check if it's a mobile device
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            
                            if (isMobile) {
                              // On mobile, use tel: protocol
                              window.location.href = 'tel:+917573990005';
                            } else {
                              // On desktop, try to copy to clipboard first
                              if (navigator.clipboard && window.isSecureContext) {
                                navigator.clipboard.writeText('+917573990005').then(() => {
                                  alert('Support number copied to clipboard: +91 75739 90005\n\nYou can now paste it into your calling app or dial it directly.');
                                }).catch(() => {
                                  alert('Support number: +91 75739 90005\n\nPlease copy this number and use it in your calling app.\n\nAlternate support number: +91 75739 90004');
                                });
                              } else {
                                alert('Support number: +91 75739 90005\n\nPlease copy this number and use it in your calling app.\n\nAlternate support number: +91 75739 90004');
                              }
                            }
                          }
                        }}
                        className="block hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer"
                      >
                        +91 75739 90005
                      </button>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-blue-500/30 transition-all duration-300">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  </div>
                  <div className="text-gray-300 text-base">
                    <div className="font-semibold text-white mb-1">Email</div>
                    <button 
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          const emailAddress = 'adityatechnologies9@gmail.com';
                          const subject = 'Inquiry about Miracle Software';
                          const body = 'Hello,\n\nI would like to know more about Miracle Software.\n\nBest regards,';
                          
                          // Create mailto URL with proper encoding
                          const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                          
                          // Method 1: Try using window.open
                          try {
                            const emailWindow = window.open(mailtoUrl, '_blank');
                            if (!emailWindow) {
                              throw new Error('Popup blocked');
                            }
                          } catch (error) {
                            // Method 2: Try using location.href
                            try {
                              window.location.href = mailtoUrl;
                            } catch (error2) {
                              // Method 3: Try creating and clicking a link
                              try {
                                const mailtoLink = document.createElement('a');
                                mailtoLink.href = mailtoUrl;
                                mailtoLink.style.display = 'none';
                                document.body.appendChild(mailtoLink);
                                mailtoLink.click();
                                document.body.removeChild(mailtoLink);
                              } catch (error3) {
                                // Final fallback: Copy email to clipboard
                                if (navigator.clipboard && window.isSecureContext) {
                                  navigator.clipboard.writeText(emailAddress).then(() => {
                                    alert(`Email address copied to clipboard: ${emailAddress}\n\nSubject: ${subject}\n\nPlease paste the email address in your email client and send us an inquiry.`);
                                  }).catch(() => {
                                    alert(`Email: ${emailAddress}\n\nSubject: ${subject}\n\nPlease copy this email address and send us an inquiry.`);
                                  });
                                } else {
                                  alert(`Email: ${emailAddress}\n\nSubject: ${subject}\n\nPlease copy this email address and send us an inquiry.`);
                                }
                              }
                            }
                          }
                        }
                      }}
                      className="hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer"
                    >
                      adityatechnologies9@gmail.com
                    </button>
                  </div>
                </div>

                {/* Office Time */}
                <div className="flex items-center group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-yellow-500/30 transition-all duration-300">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  </div>
                  <div className="text-gray-300 text-base">
                    <div className="font-semibold text-white mb-1">Office Hours</div>
                    <span>10am - 7pm</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-600/50 mt-16 pt-10">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              {/* Copyright */}
              <div className="text-gray-400 text-sm font-medium">
                © 2025 Aditya Technologies. All Rights Reserved.
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <div className="text-gray-400 text-sm font-medium">
                 
                </div>
                <div className="flex space-x-4">
                  {/* YouTube */}
                  <button 
                    onClick={() => {
                      window.open('https://www.youtube.com/c/adityatech19', '_blank', 'noopener,noreferrer');
                    }}
                    className="group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-12 cursor-pointer" 
                    style={{ backgroundColor: '#00194c' }}
                  >
                    <svg className="w-5 h-5 text-white transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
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
                    className="group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:-rotate-12 cursor-pointer" 
                    style={{ backgroundColor: '#00194c' }}
                  >
                    <svg className="w-5 h-5 text-white transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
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
                    className="group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-12 cursor-pointer" 
                    style={{ backgroundColor: '#00194c' }}
                  >
                    <svg className="w-5 h-5 text-white transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>
                    <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-150 transition-all duration-300 -z-20"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
} 