'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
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

export default function MiracleCloudERPPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroRef, isHeroVisible] = useScrollAnimation();
  const [featuresRef, isFeaturesVisible] = useScrollAnimation();
  const [benefitsRef, isBenefitsVisible] = useScrollAnimation();
  const [ctaRef, isCtaVisible] = useScrollAnimation();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LocalSEO pageType="software" customLocation="Surat" />
      <Navigation />

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Enhanced Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Background Image */}
          <Image
            src="/images/cloud-hero.jpg"
            alt="Cloud ERP Business Solution"
            fill
            className="object-cover object-center"
            priority
            quality={100}
            sizes="100vw"
            style={{
              objectPosition: 'center center',
              imageRendering: 'auto'
            }}
          />
          {/* Enhanced Dark Overlay with Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/50 z-20"></div>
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
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-6xl mx-auto">
            {/* Enhanced Badge */}
            <div className={`hero-badge inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-600/40 to-purple-600/40 border border-blue-400/60 text-blue-200 text-xs font-bold mb-12 backdrop-blur-md shadow-2xl transition-all duration-1000 ${isHeroVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="hero-badge-icon w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3 animate-pulse shadow-lg"></div>
              <span className="animate-text-shine bg-gradient-to-r from-blue-200 via-white to-blue-200 bg-clip-text text-transparent font-semibold">
                ☁️ #1 CLOUD-BASED ERP SOLUTION FOR MODERN BUSINESSES!
              </span>
              <div className="hero-badge-icon w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full ml-3 animate-pulse shadow-lg"></div>
            </div>

            {/* Enhanced Main Headline */}
            <h1 className={`erp-hero-title hero-title text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 leading-tight transition-all duration-1000 delay-200 ${isHeroVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <span className="hero-title block text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text animate-gradient-x mb-4">
                Miracle Cloud ERP
              </span>
              <span className="erp-hero-subtitle hero-subtitle block text-white transition-all duration-1000 delay-400 text-3xl md:text-4xl lg:text-5xl xl:text-6xl">Powering Your Business</span>
              <span className="erp-hero-tagline hero-tagline block text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl mt-6 transition-all duration-1000 delay-600 font-semibold">
                Anytime, Anywhere!
              </span>
            </h1>

            {/* Enhanced Description */}
            <p className={`erp-hero-description hero-description text-lg md:text-xl lg:text-2xl text-gray-200 mb-10 max-w-4xl mx-auto leading-relaxed transition-all duration-1000 delay-800 ${isHeroVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Say goodbye to outdated software and hello to a smarter way of managing your business. 
              <strong className="text-white"> Miracle Pure Cloud ERP</strong> is your all-in-one, 100% cloud-based solution designed to simplify operations, boost productivity, and keep your business running smoothly.
            </p>

            {/* Enhanced CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-1000 ${isHeroVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Link
                href="#demo"
                className="hero-cta-button group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all duration-500 transform hover:scale-110 hover:shadow-2xl overflow-hidden"
              >
                {/* Background Animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                <div className="relative z-10 flex items-center">
                  <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Schedule Demo Now</span>
                </div>
              </Link>
              
              <a
                href="tel:+919173555942"
                className="hero-cta-button group relative px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-blue-900 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl overflow-hidden"
              >
                {/* Animated Border */}
                <div className="absolute inset-0 border-2 border-white rounded-xl group-hover:border-transparent transition-all duration-500"></div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                <div className="relative z-10 flex items-center">
                  <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call: +91 91735 55942
                </div>
              </a>
            </div>

            {/* Enhanced Features Preview */}
            <div className={`hero-features mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-1200 ${isHeroVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {[
                { icon: "☁️", title: "100% Cloud-Based", desc: "Access from anywhere" },
                { icon: "🔒", title: "Bank-Level Security", desc: "Enterprise protection" },
                { icon: "⚡", title: "Lightning Fast", desc: "Real-time updates" }
              ].map((feature, index) => (
                <div key={index} className="hero-feature-card group relative bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-700 transform hover:-translate-y-2 hover:scale-105">
                  <div className="hero-feature-icon text-3xl mb-3 group-hover:scale-110 transition-transform duration-500">
                    {feature.icon}
                  </div>
                  <h3 className="hero-feature-title text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="hero-feature-desc text-gray-300 text-xs">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className={`py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden transition-all duration-1000 ${isFeaturesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className={`erp-features-title features-title text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6 leading-tight transition-all duration-1000 delay-200 ${isFeaturesVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Cloud-Native Convenience
            </h2>
            <p className={`erp-features-description features-description text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${isFeaturesVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Access your system from anywhere, anytime—no downloads, no hassles.
            </p>
          </div>

          <div className="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "☁️",
                title: "Work From Anywhere",
                description: "Stay connected to your business on any device, at home, office or on the go."
              },
              {
                icon: "🔒",
                title: "Enterprise-Grade Security",
                description: "Bank-level encryption, automatic backups, and robust data protection."
              },
              {
                icon: "📊",
                title: "All-in-One Business Suite",
                description: "From accounting, GST, and inventory to billing and beyond everything you need in one place."
              },
              {
                icon: "⚡",
                title: "Fast, Scalable & Reliable",
                description: "Built to grow with you, whether you're a startup or scaling up."
              }
            ].map((feature, index) => (
              <div key={index} className={`feature-card group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-blue-200 overflow-hidden transition-all duration-1000 delay-${(index + 1) * 200} ${isFeaturesVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="feature-icon text-3xl mb-4 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="erp-feature-card-title feature-card-title text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="feature-card-description text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Benefits Section */}
      <section ref={benefitsRef} className={`py-24 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white relative overflow-hidden transition-all duration-1000 ${isBenefitsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Enhanced Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-cyan-500/8 rounded-full blur-3xl animate-pulse delay-1500"></div>
          <div className="absolute bottom-1/3 left-1/3 w-56 h-56 bg-pink-500/6 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Enhanced Header */}
          <div className="text-center mb-20">
            <div className={`benefits-badge inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-400/30 to-indigo-400/30 border border-blue-400/50 text-blue-200 rounded-full text-sm font-bold mb-8 backdrop-blur-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 transform hover:scale-105 transition-all duration-1000 delay-100 ${isBenefitsVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="benefits-badge-icon w-3 h-3 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
              <span className="mr-2">🚀</span>
              REVOLUTIONARY CLOUD TECHNOLOGY
              <div className="benefits-badge-icon w-3 h-3 bg-indigo-400 rounded-full ml-3 animate-pulse"></div>
            </div>
            
            <h2 className={`erp-benefits-title benefits-title text-6xl md:text-7xl font-bold mb-8 leading-tight transition-all duration-1000 delay-200 ${isBenefitsVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <span className="block text-transparent bg-gradient-to-r from-blue-300 via-white to-indigo-300 bg-clip-text animate-gradient-x mb-4 drop-shadow-2xl">
                Why Choose Miracle Cloud ERP?
              </span>
              <span className="erp-benefits-subtitle benefits-subtitle block text-2xl md:text-3xl text-gray-300 font-normal mt-4">
                Experience the Future of Business Management
              </span>
            </h2>
            
            <p className={`erp-benefits-description benefits-description text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${isBenefitsVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Transform your business operations with cutting-edge cloud technology designed for modern enterprises
            </p>
          </div>

          {/* Enhanced Benefits Grid */}
          <div className="benefits-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: "☁️",
                title: "Zero Infrastructure",
                subtitle: "100% Cloud-Based",
                description: "Eliminate hardware costs and IT overhead. Access your business data from anywhere, anytime with enterprise-grade cloud infrastructure.",
                features: ["No installations", "No maintenance", "Instant access"],
                gradient: "from-blue-400/20 to-cyan-400/20"
              },
              {
                icon: "🔒",
                title: "Military-Grade Security",
                subtitle: "Bank-Level Protection",
                description: "Your data is protected with AES-256 encryption, multi-factor authentication, and SOC 2 compliance standards.",
                features: ["AES-256 encryption", "MFA protection", "SOC 2 compliant"],
                gradient: "from-indigo-400/20 to-purple-400/20"
              },
              {
                icon: "⚡",
                title: "Lightning Performance",
                subtitle: "Real-Time Processing",
                description: "Experience blazing-fast performance with optimized cloud architecture and real-time data synchronization.",
                features: ["< 100ms response", "Real-time sync", "99.9% uptime"],
                gradient: "from-yellow-400/20 to-orange-400/20"
              },
              {
                icon: "📱",
                title: "Universal Access",
                subtitle: "Cross-Platform Ready",
                description: "Seamlessly work across all devices - smartphones, tablets, laptops, and desktops with responsive design.",
                features: ["Mobile-first design", "Offline capability", "Touch optimized"],
                gradient: "from-green-400/20 to-emerald-400/20"
              },
              {
                icon: "🔄",
                title: "Always Current",
                subtitle: "Automatic Updates",
                description: "Stay ahead with automatic feature updates, security patches, and performance improvements without downtime.",
                features: ["Zero-downtime updates", "Auto backups", "Feature rollouts"],
                gradient: "from-purple-400/20 to-pink-400/20"
              },
              {
                icon: "📊",
                title: "Intelligent Insights",
                subtitle: "AI-Powered Analytics",
                description: "Make data-driven decisions with advanced analytics, predictive insights, and customizable dashboards.",
                features: ["Predictive analytics", "Custom dashboards", "Real-time reports"],
                gradient: "from-cyan-400/20 to-blue-400/20"
              }
            ].map((benefit, index) => (
              <div key={index} className={`benefit-card group relative bg-gradient-to-br from-white/8 to-white/12 backdrop-blur-xl rounded-2xl p-6 border border-white/25 hover:border-blue-400/50 transition-all duration-700 transform hover:-translate-y-3 hover:scale-105 hover:rotate-1 transition-all duration-1000 delay-${(index + 1) * 200} ${isBenefitsVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                {/* Enhanced Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 via-blue-400/8 to-blue-400/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-2xl"></div>
                
                {/* Icon Container */}
                <div className="relative z-10">
                  <div className={`benefit-icon w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-2xl`}>
                    <span className="text-2xl sm:text-3xl group-hover:scale-125 transition-transform duration-500">
                      {benefit.icon}
                    </span>
                  </div>
                  
                  {/* Title & Subtitle */}
                  <h3 className="benefit-title text-xl font-bold mb-2 group-hover:text-blue-300 transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="benefit-subtitle text-blue-400 font-semibold mb-3 text-xs uppercase tracking-wider">
                    {benefit.subtitle}
                  </p>
                  
                  {/* Description */}
                  <p className="benefit-description text-gray-300 leading-relaxed mb-4 text-sm">
                    {benefit.description}
                  </p>
                  
                  {/* Enhanced Feature List */}
                  <div className="benefit-features space-y-2">
                    {benefit.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300 group-hover:translate-x-2 transition-transform duration-300">
                        <div className="benefit-feature-bullet w-2 h-2 bg-blue-400 rounded-full mr-2 group-hover:scale-150 group-hover:bg-blue-300 transition-all duration-300 shadow-sm"></div>
                        <span className="benefit-feature-text font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Stats Section */}
          <div className={`erp-stats-grid stats-grid grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 md:gap-8 mt-16 sm:mt-20 transition-all duration-1000 delay-800 ${isBenefitsVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[
              { number: "99.9%", label: "Uptime Guarantee", icon: "🔄", color: "blue" },
              { number: "24/7", label: "Support Available", icon: "🛡️", color: "green" },
              { number: "50+", label: "Business Modules", icon: "📦", color: "purple" },
              { number: "10K+", label: "Happy Customers", icon: "👥", color: "orange" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`erp-stat-icon stat-icon w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 bg-gradient-to-br from-${stat.color}-400/20 to-${stat.color}-500/20 rounded-xl sm:rounded-2xl md:rounded-3xl flex items-center justify-center mx-auto mb-3 sm:mb-4 md:mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-2xl`}>
                  <span className="erp-stat-icon-text text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl group-hover:scale-125 transition-transform duration-500">{stat.icon}</span>
                </div>
                <div className={`erp-stat-number stat-number text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-${stat.color}-300 mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-500`}>
                  {stat.number}
                </div>
                <div className="erp-stat-label stat-label text-gray-400 font-medium text-sm sm:text-base md:text-lg leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} id="demo" className={`py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden transition-all duration-1000 ${isCtaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className={`cta-badge inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full text-sm font-bold mb-8 shadow-lg transform hover:scale-105 transition-all duration-300 animate-pulse transition-all duration-1000 delay-200 ${isCtaVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="mr-2">🎯</span>
            Schedule Your Miracle Cloud ERP Demo Now!
          </div>
          
          <h2 className={`erp-cta-title cta-title text-5xl md:text-6xl font-bold mb-6 leading-tight transition-all duration-1000 delay-400 ${isCtaVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="block text-transparent bg-gradient-to-r from-yellow-300 via-white to-yellow-300 bg-clip-text animate-gradient-x">
              Experience the Power of Seamless Business Management
            </span>
          </h2>
          
          <p className={`erp-cta-description cta-description text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed opacity-90 transition-all duration-1000 delay-600 ${isCtaVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Anytime, anywhere. No installations. No hassle. Just results.
          </p>
          
          <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center transition-all duration-1000 delay-800 ${isCtaVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <a 
              href="tel:+919173555942" 
              className="group relative px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl overflow-hidden"
            >
              <div className="relative z-10 flex items-center">
                Call Now: +91 91735 55942
              </div>
            </a>
            
            <Link 
              href="/contact" 
              className="group relative px-10 py-5 border-3 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-blue-600 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl overflow-hidden"
            >
              <div className="relative z-10 flex items-center">
                <span>Request Demo</span>
              </div>
            </Link>
          </div>
          
          <div className={`cta-features mt-12 flex flex-col sm:flex-row gap-8 justify-center items-center text-sm opacity-80 transition-all duration-1000 delay-1000 ${isCtaVisible ? 'animate-slide-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center">
              <span className="mr-2 text-yellow-300">⚡</span>
              <span>Cloud-Native Technology</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2 text-green-300">🛡️</span>
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2 text-blue-300">🎁</span>
              <span>Free Training & Support</span>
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
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-lg flex items-center justify-center mr-3 sm:mr-4 shadow-lg">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg flex items-center justify-center mr-3 sm:mr-4 shadow-lg">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                <h3 className="text-xl font-bold text-white mb-8 flex items-center ml-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mr-3 sm:mr-4 shadow-lg">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="ml-1">
                    <div className="text-lg font-bold">Contact</div>
                    <div className="text-lg font-bold">Us</div>
                  </div>
                </h3>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start group hover:bg-white/5 p-3 rounded-lg transition-all duration-300">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 group-hover:bg-blue-500/30 transition-all duration-300">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-500/20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 group-hover:bg-green-500/30 transition-all duration-300">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 group-hover:bg-purple-500/30 transition-all duration-300">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 group-hover:bg-yellow-500/30 transition-all duration-300">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        </>
  );
} 
