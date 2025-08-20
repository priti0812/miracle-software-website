'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import { pricing } from '@/lib/pricing';
import Counter from '../components/Counter';
import LocalSEO from '@/components/LocalSEO';

// Custom hook for scroll-triggered animations
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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

  return [ref, isVisible] as const;
};

export default function Home() {
  const [featuresRef, isFeaturesVisible] = useScrollAnimation();
  const [pricingRef, isPricingVisible] = useScrollAnimation();
  const [statsRef, isStatsVisible] = useScrollAnimation();
  const [activeTab, setActiveTab] = useState('new');

  return (
    <div className="min-h-screen">
      <LocalSEO pageType="home" customLocation="Surat" />
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20">
        {/* Background Image with Enhanced Overlay */}
        <div className="absolute inset-0 z-0 w-full h-full">
          {/* Background Image */}
        <Image
            src="/images/hero-background.jpg"
            alt="Business professionals collaborating"
            fill
            className="object-cover hero-background-image"
          priority
            quality={100}
            sizes="100vw"
            style={{
              objectPosition: 'center 20%',
              imageRendering: 'auto',
              width: '100%',
              height: '100%'
            }}
          />
          {/* Enhanced Dark Overlay with Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/50 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40 z-20"></div>
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40 z-30 animate-pulse"></div>
        </div>

        {/* Enhanced Floating Elements */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-indigo-500/30 to-pink-500/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-20 w-20 h-20 bg-gradient-to-r from-purple-500/30 to-blue-500/30 rounded-full blur-2xl animate-pulse delay-500"></div>
        <div className="absolute top-1/3 right-32 w-16 h-16 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full blur-2xl animate-pulse delay-1500"></div>
        <div className="absolute bottom-1/3 left-1/4 w-28 h-28 bg-gradient-to-r from-pink-500/30 to-purple-500/30 rounded-full blur-2xl animate-pulse delay-2000"></div>

        {/* Content */}
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center h-full flex items-center justify-center">
          <div className="max-w-5xl mx-auto py-8">
            {/* Simple Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-12 animate-fade-in-down animate-delay-200">
              <span className="mr-2 animate-bounce">✨</span>
              <span>Built for Indian MSME Industry</span>
            </div>

            {/* Simple Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight">
              <span className="block mb-2 sm:mb-4 animate-fade-in-up animate-delay-400">Miracle Software</span>
              <span className="block text-xl sm:text-2xl md:text-3xl font-light text-gray-300 animate-fade-in-up animate-delay-600">Your One-Stop Solution</span>
            </h1>

            {/* Enhanced Description */}
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-5xl mx-auto mb-8 sm:mb-12 leading-relaxed animate-fade-in-up animate-delay-800">
              <span className="inline-block animate-typing bg-gradient-to-r from-gray-200 via-white to-gray-200 bg-clip-text text-transparent">
                Miracle Accounting Software is Easy-to-use, modifiable, affordable and expandable from a single PC user to dozens of users on your Windows network and Flexible according to user&apos;s requirement
              </span>
            </p>

            {/* Simple CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up animate-delay-1000 mb-8">
              <Link 
                href="/miracle9" 
                className="inline-flex items-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg transition-all duration-300 hover:bg-gray-100 hover:scale-105 transform animate-slide-in-left animate-delay-1200"
              >
                <span>Download </span>
                <svg className="w-5 h-5 ml-2 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              
              <a 
                href="https://www.youtube.com/embed/Xz1-1ibkZyE?si=ib_qcmNIDXTqrmpR" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 border border-white text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white hover:text-gray-900 hover:scale-105 transform animate-slide-in-right animate-delay-1400"
              >
                <span>Watch Demo</span>
              </a>
            </div>

            {/* Simple Trust Indicators */}
            <div className="mt-8 flex flex-wrap justify-center items-center gap-8 text-gray-300 text-sm animate-fade-in-up animate-delay-1600">
              <div className="flex items-center animate-fade-in-left animate-delay-1800">
                <span className="mr-2 animate-pulse">✅</span>
                <span>Trusted by 10,000+ Businesses</span>
              </div>
              <div className="flex items-center animate-fade-in-up animate-delay-2000">
                <span className="mr-2 animate-pulse">🔒</span>
                <span>ISO 27001 Certified</span>
              </div>
              <div className="flex items-center animate-fade-in-right animate-delay-2200">
                <span className="mr-2 animate-pulse">🕒</span>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Icons Section */}
      <section ref={featuresRef} className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Simple Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isFeaturesVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <h2 className={`text-3xl font-bold text-gray-900 mb-4 transition-all duration-1000 ${isFeaturesVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0 translate-y-10'}`}>
              Powerful Features
            </h2>
            <p className={`text-lg text-gray-600 max-w-3xl mx-auto transition-all duration-1000 ${isFeaturesVisible ? 'animate-fade-in-up animate-delay-400' : 'opacity-0 translate-y-10'}`}>
              Everything you need to manage your finances efficiently.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* 24/7 Support */}
            <div className={`text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-500 hover:-translate-y-2 ${isFeaturesVisible ? 'animate-fade-in-up animate-delay-600' : 'opacity-0 translate-y-20'}`}>
              <div className="w-12 h-12 mx-auto mb-4 bg-blue-100 rounded-lg flex items-center justify-center animate-pulse">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Round-the-clock assistance</p>
            </div>

            {/* Bank-Level Security */}
            <div className={`text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-500 hover:-translate-y-2 ${isFeaturesVisible ? 'animate-fade-in-up animate-delay-800' : 'opacity-0 translate-y-20'}`}>
              <div className="w-12 h-12 mx-auto mb-4 bg-green-100 rounded-lg flex items-center justify-center animate-pulse">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Bank-Level Security</h3>
              <p className="text-gray-600 text-sm">Enterprise-grade protection</p>
            </div>

            {/* Cloud Sync */}
            <div className={`text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-500 hover:-translate-y-2 ${isFeaturesVisible ? 'animate-fade-in-up animate-delay-1000' : 'opacity-0 translate-y-20'}`}>
              <div className="w-12 h-12 mx-auto mb-4 bg-cyan-100 rounded-lg flex items-center justify-center animate-pulse">
                <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Cloud Sync</h3>
              <p className="text-gray-600 text-sm">Access from anywhere</p>
            </div>

            {/* Mobile Access */}
            <div className={`text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-500 hover:-translate-y-2 ${isFeaturesVisible ? 'animate-fade-in-up animate-delay-1200' : 'opacity-0 translate-y-20'}`}>
              <div className="w-12 h-12 mx-auto mb-4 bg-purple-100 rounded-lg flex items-center justify-center animate-pulse">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Mobile Access</h3>
              <p className="text-gray-600 text-sm">Manage on the go</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section ref={pricingRef} id="price-list" className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Section Header */}
          <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${isPricingVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <h2 className={`text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 transition-all duration-1000 ${isPricingVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0 translate-y-10'}`}>
              Price List
            </h2>
            <p className={`text-base sm:text-lg text-gray-600 max-w-3xl mx-auto transition-all duration-1000 ${isPricingVisible ? 'animate-fade-in-up animate-delay-400' : 'opacity-0 translate-y-10'}`}>
              All prices include GST and come with comprehensive support.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className={`flex justify-center mb-8 sm:mb-12 transition-all duration-1000 ${isPricingVisible ? 'animate-fade-in-up animate-delay-600' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-white rounded-2xl shadow-lg p-1 sm:p-2 flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-2">
              <button 
                onClick={() => setActiveTab('new')}
                className={`px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                  activeTab === 'new' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                New Software
                </button>
              <button 
                onClick={() => setActiveTab('upgrade')}
                className={`px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                  activeTab === 'upgrade' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Upgrade Software
                </button>
              <button 
                onClick={() => setActiveTab('subscription')}
                className={`px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                  activeTab === 'subscription' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Software Subscription
                </button>
            </div>
          </div>

          {/* Price Tables */}
          <div className={`space-y-8 transition-all duration-1000 ${isPricingVisible ? 'animate-fade-in-up animate-delay-800' : 'opacity-0 translate-y-20'}`}>
            {/* New Software Table */}
            {activeTab === 'new' && (
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-3xl transition-all duration-500">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white text-center">Software Version 9.0 (New Software)</h3>
                  <p className="text-blue-100 text-center mt-1 sm:mt-2 text-sm sm:text-base">Limited Period Offer - Save up to 33%</p>
              </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">#</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">Software Version 9.0 (New Software)</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-900">Single User</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-900">Multi User</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {[
                        'Miracle Billing Copy',
                        'Miracle Standard Copy',
                        'Miracle Addon Copy'
                      ]
                        .map((title) => pricing.newSoftware.find((p) => p.title === title))
                        .filter((item): item is NonNullable<typeof item> => Boolean(item))
                        .map((item, index) => (
                          <tr key={item.title} className="hover:bg-gray-50 transition-colors duration-200">
                            <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-xs sm:text-sm text-gray-900">{index + 1}</td>
                        <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6">
                              <div className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base">{item.title}</div>
                              <div className="text-xs sm:text-sm text-gray-500">{index === 0 ? 'Perfect for small businesses' : index === 1 ? 'Complete accounting solution' : 'Additional features package'}</div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-right">
                              <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 whitespace-nowrap">{item.single}</div>
                              {item.singleOld && item.singleOld !== item.single && (
                                <div className="text-xs sm:text-sm text-gray-500 line-through whitespace-nowrap">{item.singleOld}</div>
                              )}
                        </td>
                                                <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-right">
                              {item.multi === 'Not Applicable' ? (
                          <div className="text-xs sm:text-sm text-gray-500">N.A.</div>
                              ) : (
                                <>
                                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 whitespace-nowrap">{item.multi}</div>
                                  {item.multiOld && item.multiOld !== item.multi && (
                                    <div className="text-xs sm:text-sm text-gray-500 line-through whitespace-nowrap">{item.multiOld}</div>
                                  )}
                                </>
                              )}
                        </td>
                      </tr>
                        ))}
                    </tbody>
                  </table>
            </div>
                <div className="bg-gray-50 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                  <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                    <p><strong>* Limited Period Offer.</strong></p>
                    <p><strong># Terms & Conditions Applied.</strong></p>
                    <p><strong># GST 18% Extra.</strong></p>
          </div>
        </div>
            </div>
            )}

            {/* Upgrade Software Table */}
            {activeTab === 'upgrade' && (
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-3xl transition-all duration-500">
                <div className="bg-gradient-to-r from-green-600 to-blue-600 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white text-center">Upgrade from Version 6.3 Or 7.2 to 9.0</h3>
                  <p className="text-green-100 text-center mt-1 sm:mt-2 text-sm sm:text-base">Upgrade your existing software to the latest version</p>
              </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">#</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">Upgrade from Version 6.3 Or 7.2 to 9.0</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-900">Single User</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-900">Multi User</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {(() => {
                        const displayTitles = [
                          'Miracle Billing Copy',
                          'Miracle Account Copy',
                          'Miracle Super Account Copy',
                          'Miracle Standard Copy',
                          'Miracle Premium Copy',
                          'Miracle Excise Copy',
                          'Excise Copy (W/o Acc.)',
                          'Miracle Addon'
                        ];
                        return pricing.versionUpgrade.map((item, idx) => (
                          <tr key={displayTitles[idx]} className="hover:bg-gray-50 transition-colors duration-200">
                            <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-xs sm:text-sm text-gray-900">{idx + 1}</td>
                        <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6">
                              <div className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base">{displayTitles[idx]}</div>
                              <div className="text-xs sm:text-sm text-gray-500">{idx === 0 ? 'Upgrade billing features' : idx === 1 ? 'Complete accounting upgrade' : idx === 2 ? 'Advanced accounting features' : idx === 5 ? 'Excise features upgrade' : idx === 6 ? 'Excise without accounting' : idx === 7 ? 'Additional features' : 'Standard version upgrade'}</div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-right">
                              <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 whitespace-nowrap">{item.single}</div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-right">
                              {item.multi === 'Not Applicable' ? (
                          <div className="text-xs sm:text-sm text-gray-500">N.A.</div>
                              ) : (
                                <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 whitespace-nowrap">{item.multi}</div>
                              )}
                        </td>
                      </tr>
                        ));
                      })()}
                    </tbody>
                  </table>
            </div>
                <div className="bg-gray-50 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                  <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                    <p><strong># Terms & Conditions Applied.</strong></p>
                    <p><strong># GST 18% Extra.</strong></p>
                  </div>
                </div>
              </div>
            )}

            {/* Software Subscription Table */}
            {activeTab === 'subscription' && (
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-3xl transition-all duration-500">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white text-center">Software Version 9.0 (Software Subscription)</h3>
                  <p className="text-purple-100 text-center mt-1 sm:mt-2 text-sm sm:text-base">Flexible subscription plans for your business</p>
              </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">#</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">Software Version 9.0 (Software Subscription)</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-900">Single User</th>
                        <th className="px-3 sm:px-4 md:px-8 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-900">Multi User</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {[
                        'Miracle Billing Copy',
                        'Miracle Standard Copy',
                        'Miracle Addon Copy'
                      ]
                        .map((title) => pricing.subscription.find((p) => p.title === title))
                        .filter((item): item is NonNullable<typeof item> => Boolean(item))
                        .map((item, idx) => (
                          <tr key={item.title} className="hover:bg-gray-50 transition-colors duration-200">
                            <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-xs sm:text-sm text-gray-900">{idx + 1}</td>
                        <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6">
                              <div className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base">{item.title}</div>
                              <div className="text-xs sm:text-sm text-gray-500">{idx === 0 ? 'Monthly subscription' : idx === 1 ? 'Complete subscription' : 'Additional features'}</div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-right">
                              <div className="text-lg sm:text-xl md:text-2xl font-bold text-purple-600 whitespace-nowrap">{item.single}</div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-8 py-4 sm:py-6 text-right">
                              {item.multi === 'Not Applicable' ? (
                          <div className="text-xs sm:text-sm text-gray-500">NA</div>
                              ) : (
                                <div className="text-lg sm:text-xl md:text-2xl font-bold text-purple-600 whitespace-nowrap">{item.multi}</div>
                              )}
                        </td>
                      </tr>
                        ))}
                    </tbody>
                  </table>
            </div>
                <div className="bg-gray-50 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                  <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                    <p><strong># Only applicable for Version 9.0 and above</strong></p>
                    <p><strong># Terms & Conditions Applied.</strong></p>
                    <p><strong># GST 18% Extra.</strong></p>
              </div>
            </div>
              </div>
            )}
            </div>

          {/* CTA Section */}
          <div className={`text-center mt-12 sm:mt-16 transition-all duration-1000 ${isPricingVisible ? 'animate-fade-in-up animate-delay-1000' : 'opacity-0 translate-y-20'}`}>
            <div className="relative inline-block animate-pulse">
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl blur-lg opacity-75 animate-pulse"></div>
            <Link 
              href="/contact" 
                className="relative inline-flex items-center px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold text-sm sm:text-base md:text-lg rounded-2xl transition-all duration-500 transform hover:scale-110 hover:shadow-2xl shadow-xl animate-bounce"
              >
                <span className="mr-2 sm:mr-3">Get Quote Now</span>
                <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </Link>
            </div>
            <p className={`text-gray-600 mt-4 sm:mt-6 text-sm sm:text-lg font-medium transition-all duration-1000 ${isPricingVisible ? 'animate-fade-in-up animate-delay-1200' : 'opacity-0 translate-y-10'}`}>
              Contact us for custom pricing and enterprise solutions
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section ref={statsRef} className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
            {/* Left Section - Text Description */}
            <div className={`text-left transition-all duration-1000 ${isStatsVisible ? 'animate-slide-in-left' : 'opacity-0 -translate-x-20'}`}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight animate-fade-in-up animate-delay-200">
                Miracle Is A Community Of Expertise At Your Fingertips.
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed animate-fade-in-up animate-delay-400">
                Our active dealer network is our secret weapon. Gain insights, share best practices and unlock the full potential of Miracle Accounting Software together.
              </p>
            </div>

            {/* Right Section - Statistics Boxes */}
            <div className={`space-y-4 sm:space-y-6 transition-all duration-1000 ${isStatsVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-20'}`}>
              {/* Satisfied Clients */}
              <div className="bg-white rounded-2xl border-2 border-blue-200 p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 statistics-card animate-fade-in-up animate-delay-600">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 sm:space-x-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center animate-pulse">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-600 mb-1 sm:mb-2">
                        <Counter target={100000} className="counter counter-blue" />
                      </div>
                      <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">Satisfied Clients</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Segments */}
              <div className="bg-white rounded-2xl border-2 border-green-200 p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 statistics-card animate-fade-in-up animate-delay-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 sm:space-x-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center animate-pulse">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-1 sm:mb-2">
                        <Counter target={100} className="counter counter-green" />
                      </div>
                      <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">Business Segments</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Dealers */}
              <div className="bg-white rounded-2xl border-2 border-purple-200 p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 statistics-card animate-fade-in-up animate-delay-1000">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 sm:space-x-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center animate-pulse">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-600 mb-1 sm:mb-2">
                        <Counter target={75} className="counter counter-purple" />
                      </div>
                      <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">Active Dealers</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-white relative overflow-hidden" style={{ backgroundColor: '#00194c' }}>
        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/10"></div>
        
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-6 lg:gap-16 w-full">
            
            {/* Left Section - Company Information & About Us */}
              <div className="space-y-4 sm:space-y-4 text-left w-full sm:ml-2">
              {/* Logo */}
                <div className="flex flex-row items-center justify-start space-x-4 mt-4 sm:mt-4 md:mt-0">
                <div className="page-logo-container px-4 py-3 bg-white/15 backdrop-blur-md rounded-xl border border-white/25 shadow-lg hover:bg-white/20 transition-all duration-300">
          <Image
                    src="/images/logo.jpg"
                    alt="Aditya Technologies"
                    width={200}
                    height={60}
                    className="page-logo h-16 w-auto max-w-[200px] object-contain"
                    priority
                    style={{
                      maxHeight: '64px',
                      minHeight: '56px',
                      filter: 'brightness(1.2) contrast(1.2)',
                      mixBlendMode: 'normal'
                    }}
                  />
                </div>
                <div className="page-logo-divider mx-2 w-px h-16 bg-gradient-to-b from-transparent via-gray-400 to-transparent"></div>
                  <div className="page-logo-container px-4 py-3 bg-white/15 backdrop-blur-md rounded-xl border border-white/25 shadow-lg hover:bg-white/20 transition-all duration-300">
          <Image
                       src="/images/miracle2.jpg"
                    alt="Miracle Accounting Software"
                       width={200}
                       height={60}
                       className="page-miracle-logo h-16 w-auto max-w-[200px] object-contain"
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
                <div className="space-y-3 sm:space-y-4 sm:ml-2">
                  <p className="text-gray-300 text-sm sm:text-base text-left">
                  We are a premium authorized dealer of Miracle Accounting Software, driven by innovation and backed by a team of experienced professionals.
              </p>
              
                  <p className="text-gray-300 text-sm sm:text-base text-left">
                  At Aditya Technologies, we specialize in delivering tailored accounting solutions and dedicated customer support. Our mission is to ensure that every client receives exceptional value, reliability, and seamless software experiences to help their business thrive.
              </p>
              </div>
              
              {/* About Us Button */}
                 <div className="flex justify-start sm:ml-2">
                <Link href="/about" className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm sm:text-base">
                  <span>About Us</span>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 sm:ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Middle Section - Quick Menu & Our Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-4 sm:ml-2">
              {/* Quick Menu */}
              <div className="space-y-4 sm:space-y-4 mt-0 sm:mt-0 md:mt-0">
                                  <h3 className="text-lg sm:text-xl font-bold text-white mb-6 sm:mb-8 flex items-center justify-start">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-lg flex items-center justify-center mr-4 shadow-lg mt-0 sm:mt-4 md:mt-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-lg font-bold">Quick</div>
                    <div className="text-lg font-bold">Menu</div>
                  </div>
                </h3>
                <ul className="space-y-2 sm:space-y-2 sm:ml-2">
                  {[
                    { name: 'About Us', href: '/about' },
                    { name: 'Miracle Desktop Softwares', href: '/miracle-billing-software' },
                    { name: 'Miracle Cloud Application', href: '/miracle-cloud-erp' },
                    { name: 'Download Miracle Software', href: '/miracle9#download' },
                    { name: 'Miracle Software FAQs', href: '/faqs' },
                    { name: 'Contact Us', href: '/contact' }
                  ].map((item, index) => (
                    <li key={index}>
                      <Link href={item.href} className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group py-1 justify-start leading-relaxed">
                        <svg className="w-4 h-4 text-blue-400 mr-3 sm:mr-4 group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        <span className="text-sm sm:text-lg font-medium group-hover:font-semibold transition-all duration-300 leading-relaxed">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Our Products */}
              <div className="space-y-4 sm:space-y-4 mt-0 sm:mt-0 md:mt-0">
                                  <h3 className="text-lg sm:text-xl font-bold text-white mb-6 sm:mb-8 flex items-center justify-start">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg flex items-center justify-center mr-4 shadow-lg mt-0 sm:mt-4 md:mt-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-lg font-bold">Our</div>
                    <div className="text-lg font-bold">Products</div>
                  </div>
                </h3>
                <ul className="space-y-2 sm:space-y-2 sm:ml-2">
                  {[
                    { name: 'Miracle Billing Software', href: '/miracle-billing-software' },
                    { name: 'Miracle Lite Software', href: '/miracle-lite-software' },
                    { name: 'Miracle Standard Software', href: '/miracle-standard-software' },
                    { name: 'Miracle Industry Software', href: '/miracle-industry-software' },
                    { name: 'Miracle Cloud App', href: '/miracle-cloud-erp' }
                  ].map((item, index) => (
                    <li key={index}>
                      <Link href={item.href} className="flex items-center text-gray-300 hover:text-white transition-all duration-300 group py-1 justify-start leading-relaxed">
                        <svg className="w-4 h-4 text-green-400 mr-3 sm:mr-4 group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        <span className="text-sm sm:text-lg font-medium group-hover:font-semibold transition-all duration-300 leading-relaxed">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
    </div>

            {/* Right Section - Contact Us */}
            <div className="space-y-4 sm:space-y-4 mt-0 sm:mt-0 md:mt-0 sm:ml-2">
                              <h3 className="text-lg sm:text-xl font-bold text-white mb-6 sm:mb-8 flex items-center justify-start">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mr-4 shadow-lg mt-0 sm:mt-4 md:mt-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-1">
                  <div className="text-lg font-bold">Contact</div>
                  <div className="text-lg font-bold">Us</div>
                </div>
              </h3>
              
              <div className="space-y-3 sm:space-y-4 sm:ml-2">
                {/* Address */}
                <div className="flex items-start group hover:bg-white/5 p-2 sm:p-3 rounded-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-blue-500/30 transition-all duration-300">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  </div>
                  <div className="text-gray-300 text-sm sm:text-base">
                    <div className="font-semibold text-white mb-1 text-left">Address</div>
                    <button 
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          const address = '206, Ram Nivas Complex, Above Mafatlal Shop, Opp. Geeta bakery, Mini bazar, Varachha Main Road, SURAT 395006';
                          const googleMapsUrl = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
                          window.open(googleMapsUrl, '_blank');
                        }
                      }}
                      className="hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer"
                    >
                    206, Ram Nivas Complex , Above Mafatlal Shop , Opp. Geeta bakery , Mini bazar , Varachha Main Road, SURAT 395006.
                    </button>
                  </div>
                </div>

                {/* Sales Phone */}
                <div className="flex items-center group hover:bg-white/5 p-2 sm:p-3 rounded-lg transition-all duration-300">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-500/20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 group-hover:bg-green-500/30 transition-all duration-300">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="text-gray-300 text-xs sm:text-sm md:text-base">
                    <div className="font-semibold text-white mb-1 text-left text-sm sm:text-base">Sales</div>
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
                        className="block hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer text-xs sm:text-sm"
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
                        className="block hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer text-xs sm:text-sm"
                      >
                        +91 80005 13252
                      </button>
                    </div>
                  </div>
                </div>

                {/* Support Phone */}
                <div className="flex items-center group hover:bg-white/5 p-2 sm:p-3 rounded-lg transition-all duration-300">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 group-hover:bg-purple-500/30 transition-all duration-300">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                    </svg>
                  </div>
                  <div className="text-gray-300 text-xs sm:text-sm md:text-base">
                    <div className="font-semibold text-white mb-1 text-left text-sm sm:text-base">Support</div>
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
                        className="block hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer text-xs sm:text-sm"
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
                        className="block hover:text-white transition-colors duration-300 text-left w-full bg-transparent border-none cursor-pointer text-xs sm:text-sm"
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
                      className="hover:text-white transition-colors duration-300 text-center md:text-left w-full bg-transparent border-none cursor-pointer"
                    >
                      adityatechnologies9@gmail.com
                    </button>
                  </div>
                </div>

                {/* Office Time */}
                <div className="flex items-center group hover:bg-white/5 p-2 sm:p-3 rounded-lg transition-all duration-300">
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-yellow-500/30 transition-all duration-300">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  </div>
                  <div className="text-gray-300 text-sm sm:text-base">
                    <div className="font-semibold text-white mb-1 text-center md:text-left">Office Hours</div>
                    <span className="text-center md:text-left block">10am - 7pm</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-600/50 mt-12 sm:mt-16 pt-8 sm:pt-10">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              {/* Copyright */}
              <div className="text-gray-400 text-xs sm:text-sm font-medium text-center md:text-left">
                © 2025 Aditya Technologies. All Rights Reserved.
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <div className="text-gray-400 text-sm font-medium">
                 
                </div>
                <div className="flex space-x-3 sm:space-x-4">
                  {/* YouTube */}
                  <button 
                    onClick={() => {
                      window.open('https://www.youtube.com/c/adityatech19', '_blank', 'noopener,noreferrer');
                    }}
                    className="group relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-12 cursor-pointer" 
                    style={{ backgroundColor: '#00194c' }}
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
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
                    className="group relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:-rotate-12 cursor-pointer" 
                    style={{ backgroundColor: '#00194c' }}
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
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
                    className="group relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-12 cursor-pointer" 
                    style={{ backgroundColor: '#00194c' }}
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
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
    </div>
  );
}