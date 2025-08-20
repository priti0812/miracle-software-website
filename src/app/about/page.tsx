'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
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

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [whyChooseRef, isWhyChooseVisible] = useScrollAnimation();
  const [aboutRef, isAboutVisible] = useScrollAnimation();
  const [statsRef, isStatsVisible] = useScrollAnimation();
  const [contactRef, isContactVisible] = useScrollAnimation();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <LocalSEO pageType="about" customLocation="Surat" />
      <Navigation />
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gray-900 min-h-screen">
          {/* About Hero Background */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <Image
              src="/images/about-hero.jpg"
              alt="About Hero Background"
              fill
              className="object-cover object-center scale-125 md:scale-100"
              priority
              quality={100}
              sizes="(max-width: 768px) 100vw, 100vw"
              style={{
                filter: 'brightness(0.7) contrast(1.2)',
                objectPosition: 'center center',
                objectFit: 'cover',
                zIndex: 0,
                minHeight: '100vh',
                minWidth: '100vw'
              }}
            />
            {/* Enhanced Dark Overlay for Better Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/60"></div>
          </div>
          
          {/* Enhanced Floating Elements */}
          <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-500/40 to-purple-500/40 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-r from-indigo-500/40 to-pink-500/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-20 w-24 h-24 bg-gradient-to-r from-purple-500/40 to-blue-500/40 rounded-full blur-2xl animate-pulse delay-500"></div>
          <div className="absolute top-1/3 right-32 w-20 h-20 bg-gradient-to-r from-cyan-500/40 to-blue-500/40 rounded-full blur-2xl animate-pulse delay-1500"></div>
          <div className="absolute bottom-1/3 left-1/4 w-36 h-36 bg-gradient-to-r from-pink-500/40 to-purple-500/40 rounded-full blur-3xl animate-pulse delay-2000"></div>
          <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-gradient-to-r from-green-500/30 to-blue-500/30 rounded-full blur-xl animate-pulse delay-3000"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center py-16 md:py-0">
            <div className="text-center">
              {/* Simple Badge */}
              <div className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs md:text-sm font-medium mb-8 md:mb-12">
                <span className="mr-2">✨</span>
                <span>Premium Authorized Dealer</span>
              </div>

              {/* Simple Main Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 md:mb-8 leading-tight">
                <span className="block mb-3 md:mb-4">Why Choose Miracle</span>
                <span className="block text-xl md:text-2xl lg:text-3xl font-light text-gray-300">By Aditya Technologies</span>
              </h1>

              {/* Simple Description */}
              <p className="text-base md:text-lg lg:text-xl text-gray-200 max-w-4xl mx-auto mb-8 md:mb-12 leading-relaxed">
                  Experience the power of seamless accounting with India&apos;s most trusted Miracle Software dealer.
              </p>

              {/* Simple CTA Button */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link href="/miracle9" className="inline-flex items-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg transition-all duration-300 hover:bg-gray-100">
                  <span>Download Software</span>
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </Link>
              </div>


              <div className="flex justify-center items-center space-x-8 mt-12 text-blue-200">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">5+ Years Experience</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">500+ Happy Clients</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section ref={whyChooseRef} className="py-16 md:py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.5%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isWhyChooseVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium mb-6">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Why Choose Aditya Technologies
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                The Ultimate Choice for
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Miracle Software</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Discover why leading businesses across India trust Aditya Technologies for their accounting software needs
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
              {/* Feature 1 */}
              <div className={`group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden ${isWhyChooseVisible ? 'animate-fade-in-up delay-200' : 'opacity-0 translate-y-10'} hover:animate-fade-in-up`}>
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">Authorized Miracle Dealer</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Official partnership with Miracle Software ensures you get genuine products with full warranty and support.
                </p>
              </div>

              {/* Feature 2 */}
              <div className={`group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden ${isWhyChooseVisible ? 'animate-fade-in-up delay-400' : 'opacity-0 translate-y-10'} hover:animate-fade-in-up`}>
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">Expert Technical Support</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Our certified technicians provide 24/7 support to ensure your software runs smoothly without any issues.
                </p>
              </div>

              {/* Feature 3 */}
              <div className={`group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden ${isWhyChooseVisible ? 'animate-fade-in-up delay-600' : 'opacity-0 translate-y-10'} hover:animate-fade-in-up`}>
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">Lightning Fast Setup</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Get your Miracle Software up and running within hours, not days. Quick installation and configuration.
                </p>
              </div>

              {/* Feature 4 */}
              <div className={`group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden ${isWhyChooseVisible ? 'animate-fade-in-up delay-800' : 'opacity-0 translate-y-10'} hover:animate-fade-in-up`}>
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">Best Price Guarantee</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Competitive pricing with no hidden costs. We offer the best value for your investment in Miracle Software.
                </p>
              </div>

              {/* Feature 5 */}
              <div className={`group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden ${isWhyChooseVisible ? 'animate-fade-in-up delay-1000' : 'opacity-0 translate-y-10'} hover:animate-fade-in-up`}>
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">Custom Solutions</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Tailored software solutions designed specifically for your business needs and industry requirements.
                </p>
              </div>

              {/* Feature 6 */}
              <div className={`group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden ${isWhyChooseVisible ? 'animate-fade-in-up delay-1200' : 'opacity-0 translate-y-10'} hover:animate-fade-in-up`}>
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">Lifetime Support</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Ongoing support and updates throughout your software lifecycle. We&apos;re here for you every step of the way.
                </p>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 sm:p-8 md:p-12 text-white">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
                Ready to Transform Your Business?
              </h3>
              <p className="text-sm sm:text-lg md:text-xl text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto">
                Join thousands of satisfied customers who have already upgraded to Miracle Software with Aditya Technologies
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-4 sm:space-y-0 sm:space-x-6">
                <a href="tel:+919173555942" className="group bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-blue-50 transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 hover:shadow-2xl shadow-lg">
                  <span className="flex items-center justify-center text-sm sm:text-base">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Call Now: +91-91735 55942
                  </span>
                </a>
                <a href="https://www.youtube.com/embed/Xz1-1ibkZyE?si=ib_qcmNIDXTqrmpR" target="_blank" rel="noopener noreferrer" className="group border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 hover:shadow-2xl">
                  <span className="flex items-center justify-center text-sm sm:text-base">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Get Free Demo
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section ref={aboutRef} className={`py-16 md:py-20 bg-gradient-to-br from-white to-gray-50 transition-all duration-1000 ${isAboutVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
              <div className="space-y-8">
                <div className="group">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 group-hover:text-blue-600 transition-colors duration-500">
                    About Aditya Technologies
                  </h2>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed group-hover:text-gray-700 transition-colors duration-500">
                    Aditya Technologies is a Premium authorized dealer of Miracle Accounting & Billing Software,
                    serving businesses across India with reliable accounting solutions. With years of experience
                    in delivering trusted software solutions, we are committed to helping businesses grow with
                    effective, user-friendly software.
                  </p>
                </div>
                <div className="space-y-6">
                  <div className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-semibold text-lg group-hover:text-blue-600 transition-colors duration-300">Authorized Miracle Software Dealer</span>
                  </div>
                  <div className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-semibold text-lg group-hover:text-green-600 transition-colors duration-300">Expert Technical Support</span>
                  </div>
                  <div className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-semibold text-lg group-hover:text-purple-600 transition-colors duration-300">Customized Business Solutions</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 lg:mt-0">
                <div className="relative max-w-sm md:max-w-md lg:max-w-none mx-auto lg:mx-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transform rotate-3"></div>
                  <div className="relative bg-white rounded-2xl p-4 md:p-6 lg:p-8 shadow-2xl">
                    <Image
                      src="/images/logo.jpg"
                      alt="Aditya Technologies"
                      width={400}
                      height={200}
                      className="w-full max-w-[200px] md:max-w-[300px] lg:max-w-none h-auto object-contain mb-4 md:mb-6 mx-auto"
                    />
                                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 text-center">Our Expertise</h3>
                      <div className="space-y-2 md:space-y-3 text-center">
                                              <div className="flex justify-between items-center">
                          <span className="text-sm md:text-base text-gray-600">Years of Experience</span>
                          <span className="text-sm md:text-base font-bold text-blue-600">5+ Years</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm md:text-base text-gray-600">Happy Clients</span>
                          <span className="text-sm md:text-base font-bold text-blue-600">500+</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm md:text-base text-gray-600">Business Segments</span>
                          <span className="text-sm md:text-base font-bold text-blue-600">50+</span>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section ref={statsRef} className={`py-12 md:py-16 lg:py-20 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-1000 ${isStatsVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 md:mb-12 lg:mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 md:mb-3 lg:mb-4">
                Delivering Value, One Number at a Time
              </h2>
              <p className="text-lg md:text-xl text-blue-100">
                Our commitment to excellence reflected in numbers
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <div className="group text-center p-4 md:p-6 lg:p-8 rounded-2xl hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-1 md:mb-2 group-hover:text-yellow-300 transition-colors duration-500">5+</div>
                <div className="text-blue-100 text-base md:text-lg group-hover:text-white transition-colors duration-500">Years of Excellence</div>
                <div className="w-16 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto mt-2 md:mt-4 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
              <div className="group text-center p-4 md:p-6 lg:p-8 rounded-2xl hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-1 md:mb-2 group-hover:text-green-300 transition-colors duration-500">500+</div>
                <div className="text-blue-100 text-base md:text-lg group-hover:text-white transition-colors duration-500">Business Segments Served</div>
                <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-emerald-400 mx-auto mt-2 md:mt-4 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
              <div className="group text-center p-4 md:p-6 lg:p-8 rounded-2xl hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <div className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-1 md:mb-2 group-hover:text-purple-300 transition-colors duration-500">10+</div>
                <div className="text-blue-100 text-base md:text-lg group-hover:text-white transition-colors duration-500">Experienced Team</div>
                <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mt-2 md:mt-4 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section ref={contactRef} className={`py-20 bg-gradient-to-r from-blue-900 to-indigo-900 transition-all duration-1000 ${isContactVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              We&apos;re Just a Call Away!
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Interested in buying Miracle Software or need expert support? We specialize in delivering
              Miracle Accounting Software along with reliable, professional support.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="tel:+919173555942" className="group bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 hover:shadow-2xl shadow-lg flex items-center justify-center">
                <svg className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91-91735 55942
              </a>
              <Link href="/contact" className="group border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-900 transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 hover:shadow-2xl">
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Contact Us Now
                </span>
              </Link>
            </div>
          </div>
        </section>
      </div>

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
                    206, Ram Nivas Complex,Above Mafatlal Shop,Opp. Geeta bakery,Mini bazar, Varachha Main Road,SURAT 395006.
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
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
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
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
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
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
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