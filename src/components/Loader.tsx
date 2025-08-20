'use client';

import React, { useEffect, useRef, useState } from 'react';
import Lottie from 'lottie-react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  color?: 'blue' | 'white' | 'gray';
}

export default function Loader({ 
  size = 'md', 
  text = 'Loading...', 
  color = 'blue' 
}: LoaderProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  const colorClasses = {
    blue: 'border-blue-500',
    white: 'border-white',
    gray: 'border-gray-500'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      {/* Aesthetic Spinner */}
      <div className="relative">
        <div className={`${sizeClasses[size]} border-2 border-gray-200 border-t-2 border-t-current rounded-full animate-spin ${colorClasses[color]} mb-4`}></div>
        <div className={`absolute inset-0 ${sizeClasses[size]} border-2 border-transparent border-t-2 border-t-current rounded-full animate-spin ${colorClasses[color]}`} style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
      
      {/* Loading Text */}
      {text && (
        <p className="text-gray-600 text-sm font-medium animate-pulse">{text}</p>
      )}
    </div>
  );
}

// Door Animation Full Screen Loader
export function FullScreenLoader({ text = 'Aditya Technologies' }: { text?: string }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [doorsRemoved, setDoorsRemoved] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShowLogo(true);
      setDoorsOpen(true);
      setTimeout(() => {
        setIsHidden(true);
        setTimeout(() => setIsVisible(false), 1200);
      }, 500);
      return;
    }

    // First: Show logo immediately
    setShowLogo(true);

    // Second: Start door opening animation after logo appears
    const doorTimer = setTimeout(() => {
      setDoorsOpen(true);
    }, 1000);

    // Third: Remove doors after animation completes
    const removeTimer = setTimeout(() => {
      setDoorsRemoved(true);
    }, 2000);

    // Fourth: Hide loader after everything completes
    const hideTimer = setTimeout(() => {
      setIsHidden(true);
      setTimeout(() => {
        setIsVisible(false);
      }, 1200);
    }, 3000);

    return () => {
      clearTimeout(doorTimer);
      clearTimeout(removeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

    return (
    <div 
      className={`fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-50 transition-opacity duration-[1200ms] ease-in-out ${
        isHidden ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ pointerEvents: isHidden ? 'none' : 'all' }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400 rounded-full animate-ping opacity-75"></div>
        <div className="absolute top-20 right-20 w-1 h-1 bg-purple-400 rounded-full animate-ping opacity-75" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-20 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping opacity-75" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-10 right-10 w-1 h-1 bg-yellow-400 rounded-full animate-ping opacity-75" style={{animationDelay: '0.5s'}}></div>
      </div>

      {/* Logo - Show first above doors */}
      <div className="absolute inset-0 flex justify-center items-center z-20">
        <div 
          className={`relative w-[280px] transition-all duration-[800ms] ease-in-out ${
            showLogo 
              ? 'opacity-100 scale-100' 
              : 'opacity-0 scale-[0.8]'
          }`}
        >
          {/* Glowing background effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-3xl blur-3xl animate-pulse"></div>
          
          {/* Software Icon */}
          <div className="relative w-full h-44 mb-8 flex justify-center items-center">
            <svg 
              className="w-36 h-36 animate-pulse drop-shadow-2xl"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              style={{filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'}}
            >
              {/* Monitor Frame with gradient */}
              <defs>
                <linearGradient id="monitorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6b7280" />
                  <stop offset="100%" stopColor="#9ca3af" />
                </linearGradient>
                <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e3a8a" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              
              <rect x="10" y="15" width="80" height="50" rx="5" fill="url(#monitorGrad)" stroke="#9ca3af" strokeWidth="1"/>
              
              {/* Monitor Screen with gradient */}
              <rect x="15" y="20" width="70" height="40" rx="3" fill="url(#screenGrad)"/>
              
              {/* Monitor Stand */}
              <rect x="45" y="65" width="10" height="15" rx="2" fill="url(#monitorGrad)"/>
              
              {/* Bar Chart with enhanced colors */}
              <rect x="20" y="45" width="6" height="10" fill="#60a5fa" rx="1" className="animate-bounce drop-shadow-lg" style={{animationDelay: '0s', filter: 'drop-shadow(0 0 5px rgba(96, 165, 250, 0.8))'}}/>
              <rect x="30" y="35" width="6" height="20" fill="#ef4444" rx="1" className="animate-bounce drop-shadow-lg" style={{animationDelay: '0.2s', filter: 'drop-shadow(0 0 5px rgba(239, 68, 68, 0.8))'}}/>
              <rect x="40" y="25" width="6" height="30" fill="#06b6d4" rx="1" className="animate-bounce drop-shadow-lg" style={{animationDelay: '0.4s', filter: 'drop-shadow(0 0 5px rgba(6, 182, 212, 0.8))'}}/>
              <rect x="50" y="40" width="6" height="15" fill="#eab308" rx="1" className="animate-bounce drop-shadow-lg" style={{animationDelay: '0.6s', filter: 'drop-shadow(0 0 5px rgba(234, 179, 8, 0.8))'}}/>
              <rect x="60" y="30" width="6" height="25" fill="#f97316" rx="1" className="animate-bounce drop-shadow-lg" style={{animationDelay: '0.8s', filter: 'drop-shadow(0 0 5px rgba(249, 115, 22, 0.8))'}}/>
              
              {/* Gears with enhanced effects */}
              <g transform="translate(75, 25)" className="animate-spin drop-shadow-lg" style={{animationDuration: '3s', filter: 'drop-shadow(0 0 8px rgba(96, 165, 250, 0.6))'}}>
                <circle cx="0" cy="0" r="8" fill="#60a5fa"/>
                <circle cx="0" cy="0" r="4" fill="#ffffff"/>
                <circle cx="0" cy="0" r="6" fill="none" stroke="#ffffff" strokeWidth="1"/>
                <circle cx="0" cy="0" r="8" fill="none" stroke="#ffffff" strokeWidth="1"/>
              </g>
              
              <g transform="translate(85, 15)" className="animate-spin drop-shadow-lg" style={{animationDuration: '2s', animationDirection: 'reverse', filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))'}}>
                <circle cx="0" cy="0" r="6" fill="#ef4444"/>
                <circle cx="0" cy="0" r="3" fill="#ffffff"/>
                <circle cx="0" cy="0" r="5" fill="none" stroke="#ffffff" strokeWidth="1"/>
                <circle cx="0" cy="0" r="6" fill="none" stroke="#ffffff" strokeWidth="1"/>
              </g>
              
              <g transform="translate(70, 10)" className="animate-spin drop-shadow-lg" style={{animationDuration: '4s', filter: 'drop-shadow(0 0 8px rgba(234, 179, 8, 0.6))'}}>
                <circle cx="0" cy="0" r="7" fill="#eab308"/>
                <circle cx="0" cy="0" r="3.5" fill="#ffffff"/>
                <circle cx="0" cy="0" r="5.5" fill="none" stroke="#ffffff" strokeWidth="1"/>
                <circle cx="0" cy="0" r="7" fill="none" stroke="#ffffff" strokeWidth="1"/>
              </g>
            </svg>
          </div>
          
          {/* Brand text with enhanced styling */}
          <div className="text-center relative">
            <div className="font-bold text-5xl text-white mb-3 drop-shadow-2xl" style={{textShadow: '0 0 20px rgba(255, 255, 255, 0.5)'}}>
              Aditya
            </div>
            <div className="font-medium text-lg text-gray-200 tracking-wider drop-shadow-lg animate-pulse">
              TECHNOLOGIES
            </div>
          </div>
        </div>
      </div>

      {/* Door panels - Behind logo initially */}
      {!doorsRemoved && (
        <>
          <div 
            className={`fixed top-0 left-0 w-1/2 h-full bg-gradient-to-r from-gray-900 to-gray-800 z-10 transform-origin-center transition-transform duration-[1000ms] ease-in-out ${
              doorsOpen ? 'transform -translate-x-full' : 'transform translate-x-0'
            }`}
          ></div>
          <div 
            className={`fixed top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-900 to-gray-800 z-10 transform-origin-center transition-transform duration-[1000ms] ease-in-out ${
              doorsOpen ? 'transform translate-x-full' : 'transform translate-x-0'
            }`}
          ></div>
        </>
      )}

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          .door {
            transition: none !important;
            transform: translateX(-100%) !important;
          }
          .door.right {
            transform: translateX(100%) !important;
          }
        }
      `}</style>
    </div>
  );
}

// Aesthetic Table Loader
export function TableLoader() {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 overflow-hidden">
      <div className="animate-pulse">
        {/* Header with gradient */}
        <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg mb-6 w-1/3"></div>
        
        {/* Table Header with shimmer */}
        <div className="space-y-3 mb-6">
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
        
        {/* Table Rows with staggered animation */}
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="grid grid-cols-4 gap-4" style={{ animationDelay: `${i * 100}ms` }}>
              {[...Array(4)].map((_, j) => (
                <div key={j} className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Aesthetic Button Loader
export function ButtonLoader({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5'
  };

  return (
    <div className="relative">
      <div className={`${sizeClasses[size]} border-2 border-white border-t-transparent rounded-full animate-spin`}></div>
      <div className={`absolute inset-0 ${sizeClasses[size]} border-2 border-transparent border-t-2 border-t-white rounded-full animate-spin`} style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
    </div>
  );
}

// Aesthetic Card Loader
export function CardLoader() {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 overflow-hidden">
      <div className="animate-pulse">
        {/* Card Header */}
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full mr-4"></div>
          <div className="flex-1">
            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-1/2"></div>
          </div>
        </div>
        
        {/* Card Content */}
        <div className="space-y-3">
          <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded"></div>
          <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-5/6"></div>
          <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-4/6"></div>
        </div>
        
        {/* Card Footer */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between">
            <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-1/4"></div>
            <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-1/4"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Aesthetic Progress Loader
export function ProgressLoader({ progress = 0, text = 'Loading...' }: { progress?: number; text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      {/* Circular Progress */}
      <div className="relative w-24 h-24 mb-6">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 40}`}
            strokeDashoffset={`${2 * Math.PI * 40 * (1 - progress / 100)}`}
            className="text-blue-500 transition-all duration-300 ease-out"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-gray-700">{Math.round(progress)}%</span>
        </div>
      </div>
      
      {/* Text */}
      <p className="text-gray-600 text-sm font-medium">{text}</p>
    </div>
  );
}
