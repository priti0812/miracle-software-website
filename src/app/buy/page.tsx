'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import LocalSEO from '@/components/LocalSEO';

export default function BuyPage() {
  const [activeTab, setActiveTab] = useState<'new-software' | 'ver-upgrade' | 'copy-upgrade' | 'subscription' | 'desktop-cloud'>('new-software');
  const [selectedOptions, setSelectedOptions] = useState<{[key: string]: {type: 'single' | 'multi', price: string}}>({});
  const [quantities, setQuantities] = useState<{[key: string]: number}>({});

  const handleOptionSelect = (itemId: string, type: 'single' | 'multi', price: string) => {
    // Don't allow selection if price is "Not Applicable"
    if (price === 'Not Applicable') {
      return;
    }
    
    setSelectedOptions(prev => ({
      ...prev,
      [itemId]: { type, price }
    }));
    
    // Set default quantity for cloud solutions
    if (activeTab === 'desktop-cloud') {
      const isSingleUser = itemId.includes('cloud-0'); // Single User is first item
      setQuantities(prev => ({
        ...prev,
        [itemId]: isSingleUser ? 1 : 1 // Start with 1 for both, but Single User will be fixed
      }));
    }
  };

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return; // Don't allow quantity less than 1
    
    const isSingleUser = itemId.includes('cloud-0'); // Single User is first item
    if (isSingleUser) return; // Don't allow quantity changes for Single User
    
    setQuantities(prev => ({
      ...prev,
      [itemId]: newQuantity
    }));
  };

  const handleBuyNow = (itemId: string) => {
    const selected = selectedOptions[itemId];
    if (selected) {
      // Find the item details
      let itemTitle = '';
      let itemPrice = selected.price;
      // Determine category for checkout (new vs other)
      const category = activeTab === 'new-software' ? 'new' : 'other';
      
      // Find the item based on the active tab
      if (activeTab === 'new-software') {
        const items = [
          { title: 'Miracle Billing Copy', single: '₹ 7,000', singleOld: '₹ 9,000', multi: '₹ 11,500', multiOld: '₹ 14,000' },
          { title: 'Miracle Lite Copy', single: '₹ 9,000', singleOld: '₹ 11,000', multi: '₹ 14,000', multiOld: '₹ 16,500' },
          { title: 'Miracle Standard Copy', single: '₹ 14,000', singleOld: '₹ 16,000', multi: '₹ 23,000', multiOld: '₹ 26,000' },
          { title: 'Miracle Addon Copy', single: '₹ 4,000', singleOld: '₹ 5,000', multi: 'Not Applicable', multiOld: '' }
        ];
        const index = parseInt(itemId.split('-')[1]);
        itemTitle = items[index].title;
      } else if (activeTab === 'ver-upgrade') {
        const items = [
          { title: 'Billing Copy', single: '₹ 2,500', multi: 'Not Applicable' },
          { title: 'Account Copy', single: '₹ 4,500', multi: '₹ 8,500' },
          { title: 'Super Account Copy', single: '₹ 4,500', multi: '₹ 8,500' },
          { title: 'Standard Copy', single: '₹ 4,500', multi: '₹ 8,500' },
          { title: 'Premium Copy', single: '₹ 4,500', multi: '₹ 8,500' },
          { title: 'Excise Copy', single: '₹ 4,500', multi: '₹ 8,500' },
          { title: 'Excise Copy (W/o ACC.)', single: '₹ 4,500', multi: '₹ 8,500' },
          { title: 'Addon', single: '₹ 1,800', multi: 'Not Applicable' }
        ];
        const index = parseInt(itemId.split('-')[1]);
        itemTitle = items[index].title;
      } else if (activeTab === 'copy-upgrade') {
        const items = [
          { title: 'Billing to Standard', single: '₹ 7,000', multi: '₹ 11,500' },
          { title: 'Lite to Standard', single: '₹ 5,000', multi: '₹ 9,000' }
        ];
        const index = parseInt(itemId.split('-')[1]);
        itemTitle = items[index].title;
      } else if (activeTab === 'subscription') {
        const items = [
          { title: 'Miracle Billing Copy', single: '₹ 2,500', multi: '₹ 3,500' },
          { title: 'Miracle Lite Copy', single: '₹ 2,500', multi: '₹ 3,500' },
          { title: 'Miracle Standard Copy', single: '₹ 3,500', multi: '₹ 5,500' },
          { title: 'Miracle Addon Copy', single: '₹ 1,400', multi: 'Not Applicable' }
        ];
        const index = parseInt(itemId.split('-')[1]);
        itemTitle = items[index].title;
      } else if (activeTab === 'desktop-cloud') {
        const items = [
          { title: 'Single User', price: '₹ 600' },
          { title: 'Multi User', price: '₹ 600' }
        ];
        const index = parseInt(itemId.split('-')[1]);
        itemTitle = items[index].title;
        itemPrice = items[index].price;
      }
      
      // For cloud solutions, redirect to quotation page, otherwise to checkout
      if (activeTab === 'desktop-cloud') {
        const params = new URLSearchParams({
          product: itemTitle,
          quantity: quantities[itemId]?.toString() || '1', // Use quantity state
          price: itemPrice.replace('₹ ', '').replace(',', '')
        });
        window.location.href = `/quotation?${params.toString()}`;
      } else {
        // Redirect to checkout page with order details
        const params = new URLSearchParams({
          title: itemTitle,
          type: selected.type,
          price: itemPrice,
          category
        });
        window.location.href = `/checkout?${params.toString()}`;
      }
    }
  };



  return (
    <div className="min-h-screen bg-white">
      <LocalSEO pageType="software" customLocation="Surat" />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              <span className="mr-2">✨</span>
              Professional Software Solutions
        </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Software Pricing
              </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Choose the perfect Miracle Software solution for your business needs
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
              {[
                { id: 'new-software', label: 'New Software', icon: '🆕' },
              { id: 'ver-upgrade', label: 'Version Upgrade', icon: '⬆️' },
              { id: 'copy-upgrade', label: 'Copy Upgrade', icon: '🔄' },
                { id: 'subscription', label: 'Subscription', icon: '📅' },
              { id: 'desktop-cloud', label: 'Cloud Solution', icon: '☁️' }
              ].map((tab) => (
                <button
                  key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
              </div>
      </section>

      {/* Content Sections */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          
          {/* New Software Section */}
          {activeTab === 'new-software' && (
            <div className="space-y-8">
                    <div className="text-center">
                <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium mb-4">
                  <span className="mr-1">🔥</span>
                  Latest Version
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Software Version 9.0</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">Get the latest features and improvements with our newest software version</p>
        </div>
        
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { title: 'Miracle Billing Copy', single: '₹ 7,000', singleOld: '₹ 9,000', multi: '₹ 11,500', multiOld: '₹ 14,000' },
                  { title: 'Miracle Lite Copy', single: '₹ 9,000', singleOld: '₹ 11,000', multi: '₹ 14,000', multiOld: '₹ 16,500' },
                  { title: 'Miracle Standard Copy', single: '₹ 14,000', singleOld: '₹ 16,000', multi: '₹ 23,000', multiOld: '₹ 26,000' },
                  { title: 'Miracle Addon Copy', single: '₹ 4,000', singleOld: '₹ 5,000', multi: 'Not Applicable', multiOld: '' }
                                ].map((item, index) => {
                  const itemId = `new-${index}`;
                  const selected = selectedOptions[itemId];
                  
                  return (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300 group min-w-[280px]">
                      <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                          <span className="text-blue-600 text-lg">💼</span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
            </div>
            
                      <div className="space-y-4">
                        {/* Single User Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                            selected?.type === 'single' 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'single', item.single)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                selected?.type === 'single' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                              }`}>
                                {selected?.type === 'single' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-blue-600">👤</span>
                                <span className="text-sm font-medium text-gray-900">Single User</span>
                              </div>
                            </div>
                            <div className="text-right min-w-[120px]">
                              <div className="flex flex-col items-end gap-1">
                                <span className="text-lg font-bold text-blue-600 whitespace-nowrap">{item.single}</span>
                                {item.singleOld !== item.single && (
                                  <span className="text-sm text-gray-400 line-through whitespace-nowrap">{item.singleOld}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Multi User Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 ${
                            item.multi === 'Not Applicable' 
                              ? 'border-gray-300 bg-white cursor-not-allowed' 
                              : selected?.type === 'multi' 
                                ? 'border-blue-500 bg-blue-50 cursor-pointer hover:border-blue-400 transition-all' 
                                : 'border-gray-200 hover:border-blue-300 cursor-pointer transition-all'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'multi', item.multi)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {item.multi !== 'Not Applicable' && (
                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                  selected?.type === 'multi' 
                                    ? 'border-blue-500 bg-blue-500' 
                                    : 'border-gray-300'
                                }`}>
                                  {selected?.type === 'multi' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                </div>
                              )}
                              <div className="flex items-center gap-2">
                                <span className={item.multi === 'Not Applicable' ? 'text-gray-500' : 'text-blue-600'}>👥</span>
                                <span className={`text-sm font-medium ${item.multi === 'Not Applicable' ? 'text-black' : 'text-gray-900'}`}>Multi User</span>
                              </div>
                            </div>
                            <div className="text-right min-w-[120px]">
                              <div className="flex flex-col items-end gap-1">
                                {item.multi === 'Not Applicable' ? (
                                  <div className="flex flex-col items-end">
                                    <span className="text-sm font-bold text-blue-600">Not</span>
                                    <span className="text-sm font-bold text-blue-600">Applicable</span>
                                  </div>
                                ) : (
                                  <span className="text-lg font-bold text-blue-600 whitespace-nowrap">{item.multi}</span>
                                )}
                                {item.multiOld && item.multiOld !== item.multi && (
                                  <span className="text-sm text-gray-400 line-through whitespace-nowrap">{item.multiOld}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
              
              <button 
                          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md ${
                            selected 
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 cursor-pointer' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                          onClick={() => selected && handleBuyNow(itemId)}
                          disabled={!selected}
                        >
                          {selected ? 'Buy Now' : 'Select an option'}
              </button>
                      </div>
                    </div>
                  );
                })}
            </div>

              <div className="text-center mt-8">
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
                  <span className="mr-2 text-blue-600">ℹ️</span>
                  <p className="text-sm font-medium text-blue-800">
                    <strong>Important:</strong> Only Applicable for Version 9.0 and above • GST 18% Extra • Terms & Conditions Applied
                  </p>
                </div>
              </div>
              </div>
          )}

          {/* Version Upgrade Section */}
          {activeTab === 'ver-upgrade' && (
            <div className="space-y-8">
              <div className="text-center">
                <div className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium mb-4">
                  <span className="mr-1">⬆️</span>
                  Upgrade Available
            </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Upgrade from Version 6.3 or 7.2 to 9.0</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">Upgrade your existing software to the latest version with enhanced features</p>
          </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Billing Copy', single: '₹ 2,500', multi: 'Not Applicable' },
                  { title: 'Account Copy', single: '₹ 4,500', multi: '₹ 8,500' },
                  { title: 'Super Account Copy', single: '₹ 4,500', multi: '₹ 8,500' },
                  { title: 'Standard Copy', single: '₹ 4,500', multi: '₹ 8,500' },
                  { title: 'Premium Copy', single: '₹ 4,500', multi: '₹ 8,500' },
                  { title: 'Excise Copy', single: '₹ 4,500', multi: '₹ 8,500' },
                  { title: 'Excise Copy (W/o ACC.)', single: '₹ 4,500', multi: '₹ 8,500' },
                  { title: 'Addon', single: '₹ 1,800', multi: 'Not Applicable' }
                                ].map((item, index) => {
                  const itemId = `upgrade-${index}`;
                  const selected = selectedOptions[itemId];
                  
                  return (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300 group">
                      <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                          <span className="text-blue-600 text-lg">💼</span>
        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Single User Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                            selected?.type === 'single' 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'single', item.single)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                selected?.type === 'single' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                              }`}>
                                {selected?.type === 'single' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-blue-600">👤</span>
                                <span className="text-sm font-medium text-gray-900">Single User</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-blue-600">{item.single}</span>
                            </div>
                          </div>
            </div>

                        {/* Multi User Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 ${
                            item.multi === 'Not Applicable' 
                              ? 'border-gray-300 bg-white cursor-not-allowed' 
                              : selected?.type === 'multi' 
                                ? 'border-blue-500 bg-blue-50 cursor-pointer hover:border-blue-400 transition-all' 
                                : 'border-gray-200 hover:border-blue-300 cursor-pointer transition-all'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'multi', item.multi)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {item.multi !== 'Not Applicable' && (
                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                  selected?.type === 'multi' 
                                    ? 'border-blue-500 bg-blue-500' 
                                    : 'border-gray-300'
                                }`}>
                                  {selected?.type === 'multi' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                </div>
                              )}
                              <div className="flex items-center gap-2">
                                <span className={item.multi === 'Not Applicable' ? 'text-gray-500' : 'text-blue-600'}>👥</span>
                                <span className={`text-sm font-medium ${item.multi === 'Not Applicable' ? 'text-black' : 'text-gray-900'}`}>Multi User</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className={`text-lg font-bold ${item.multi === 'Not Applicable' ? 'text-blue-600' : 'text-blue-600'}`}>{item.multi}</span>
                            </div>
                          </div>
                        </div>
                        
                        <button 
                          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md ${
                            selected 
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 cursor-pointer' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                          onClick={() => selected && handleBuyNow(itemId)}
                          disabled={!selected}
                        >
                          {selected ? 'Buy Now' : 'Select an option'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-center mt-6">
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
                  <span className="mr-2 text-blue-600">ℹ️</span>
                  <p className="text-sm font-medium text-blue-800">
                    <strong>Important:</strong> Only Applicable for Version 9.0 and above • GST 18% Extra • Terms & Conditions Applied
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Copy Upgrade Section */}
          {activeTab === 'copy-upgrade' && (
            <div className="space-y-8">
              <div className="text-center">
                <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium mb-4">
                  <span className="mr-1">🔄</span>
                  Copy Upgrade
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Copy Upgrade</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">Upgrade your copy to a higher version with more features</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                  { title: 'Billing to Standard', single: '₹ 7,000', multi: '₹ 11,500' },
                                    { title: 'Lite to Standard', single: '₹ 5,000', multi: '₹ 9,000' }
                ].map((item, index) => {
                  const itemId = `copy-${index}`;
                  const selected = selectedOptions[itemId];
                  
                  return (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300 group">
                      <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-300 transition-colors">
                          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                            {/* Briefcase body */}
                            <rect x="4" y="8" width="16" height="12" fill="#8B4513" stroke="black" strokeWidth="1"/>
                            {/* Briefcase flap */}
                            <rect x="4" y="6" width="16" height="3" fill="#A0522D" stroke="black" strokeWidth="1"/>
                            {/* Yellow clasp */}
                            <rect x="10" y="7" width="4" height="1.5" fill="#FFD700" stroke="black" strokeWidth="0.5"/>
                            {/* Handle */}
                            <rect x="9" y="4" width="6" height="2" fill="#8B4513" stroke="black" strokeWidth="1"/>
                            <rect x="10" y="3" width="4" height="1" fill="#8B4513" stroke="black" strokeWidth="1"/>
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Single User Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                            selected?.type === 'single' 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'single', item.single)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                selected?.type === 'single' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                              }`}>
                                {selected?.type === 'single' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-blue-600">👤</span>
                                <span className="text-sm font-medium text-gray-900">Single User</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-blue-600">{item.single}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Multi User Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                            selected?.type === 'multi' 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'multi', item.multi)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                selected?.type === 'multi' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                              }`}>
                                {selected?.type === 'multi' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-blue-600">👥</span>
                                <span className="text-sm font-medium text-gray-900">Multi User</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-blue-600">{item.multi}</span>
                            </div>
                          </div>
                        </div>
                        
                <button
                          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md ${
                            selected 
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 cursor-pointer' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                          onClick={() => selected && handleBuyNow(itemId)}
                          disabled={!selected}
                        >
                          {selected ? 'Buy Now' : 'Select an option'}
                </button>
            </div>
              </div>
                  );
                })}
                  </div>
                  
                  <div className="text-center mt-6">
                    <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
                      <span className="mr-2 text-blue-600">ℹ️</span>
                      <p className="text-sm font-medium text-blue-800">
                        <strong>Important:</strong> Only Applicable for Version 9.0 and above • GST 18% Extra • Terms & Conditions Applied
                      </p>
                    </div>
                  </div>
                </div>
          )}

          {/* Software Version 9.0 Copy Section */}
          {activeTab === 'subscription' && (
            <div className="space-y-8">
              <div className="text-center">
                <div className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium mb-4">
                  <span className="mr-1">📅</span>
                  Subscription Plans
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Software Version 9.0</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">Flexible subscription options for your business needs</p>
                </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Miracle Billing Copy', single: '₹ 2,500', multi: '₹ 3,500' },
                  { title: 'Miracle Lite Copy', single: '₹ 2,500', multi: '₹ 3,500' },
                  { title: 'Miracle Standard Copy', single: '₹ 3,500', multi: '₹ 5,500' },
                                    { title: 'Miracle Addon Copy', single: '₹ 1,400', multi: 'Not Applicable' }
                ].map((item, index) => {
                  const itemId = `subscription-${index}`;
                  const selected = selectedOptions[itemId];
                  
                  return (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300 group">
                      <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-300 transition-colors">
                          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                            {/* Briefcase body */}
                            <rect x="4" y="8" width="16" height="12" fill="#8B4513" stroke="black" strokeWidth="1"/>
                            {/* Briefcase flap */}
                            <rect x="4" y="6" width="16" height="3" fill="#A0522D" stroke="black" strokeWidth="1"/>
                            {/* Yellow clasp */}
                            <rect x="10" y="7" width="4" height="1.5" fill="#FFD700" stroke="black" strokeWidth="0.5"/>
                            {/* Handle */}
                            <rect x="9" y="4" width="6" height="2" fill="#8B4513" stroke="black" strokeWidth="1"/>
                            <rect x="10" y="3" width="4" height="1" fill="#8B4513" stroke="black" strokeWidth="1"/>
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Single User Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                            selected?.type === 'single' 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'single', item.single)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                selected?.type === 'single' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                              }`}>
                                {selected?.type === 'single' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                              <div className="flex items-center gap-2">
                                <span className="text-blue-600">👤</span>
                                <span className="text-sm font-medium text-gray-900">Single User</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-blue-600">{item.single}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Multi User Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 ${
                            item.multi === 'Not Applicable' 
                              ? 'border-gray-300 bg-white cursor-not-allowed' 
                              : selected?.type === 'multi' 
                                ? 'border-blue-500 bg-blue-50 cursor-pointer hover:border-blue-400 transition-all' 
                                : 'border-gray-200 hover:border-blue-300 cursor-pointer transition-all'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'multi', item.multi)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {item.multi !== 'Not Applicable' && (
                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                  selected?.type === 'multi' 
                                    ? 'border-blue-500 bg-blue-500' 
                                    : 'border-gray-300'
                                }`}>
                                  {selected?.type === 'multi' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                </div>
                              )}
                              <div className="flex items-center gap-2">
                                <span className={item.multi === 'Not Applicable' ? 'text-gray-500' : 'text-blue-600'}>👥</span>
                                <span className={`text-sm font-medium ${item.multi === 'Not Applicable' ? 'text-black' : 'text-gray-900'}`}>Multi User</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className={`text-lg font-bold ${item.multi === 'Not Applicable' ? 'text-blue-600' : 'text-blue-600'}`}>{item.multi}</span>
                            </div>
                          </div>
                        </div>

                        <button 
                          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md ${
                            selected 
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 cursor-pointer' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                          onClick={() => selected && handleBuyNow(itemId)}
                          disabled={!selected}
                        >
                          {selected ? 'Buy Now' : 'Select an option'}
                        </button>
                      </div>
                </div>
                  );
                })}
              </div>
              
              <div className="text-center mt-8">
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                  <span className="mr-2 text-blue-600">ℹ️</span>
                  <p className="text-sm text-blue-800">
                    <strong>Only Applicable for Version 9.0 and above</strong> • GST 18% Extra • Terms & Conditions Applied
                  </p>
            </div>
              </div>
                  </div>
          )}

          {/* Desktop Miracle on Cloud Section */}
          {activeTab === 'desktop-cloud' && (
            <div className="space-y-8">
                      <div className="text-center">
                <div className="inline-flex items-center px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-medium mb-4">
                  <span className="mr-1">☁️</span>
                  Cloud Solution
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Desktop Miracle on Cloud</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">Access your software from anywhere with our cloud solution</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                  { title: 'Single User', price: '₹ 600' },
                  { title: 'Multi User', price: '₹ 600' }
                                ].map((item, index) => {
                  const itemId = `cloud-${index}`;
                  const selected = selectedOptions[itemId];
                  
                  return (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300 group">
                      <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                          <span className="text-blue-600 text-lg">☁️</span>
              </div>
                        <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  </div>

                      <div className="space-y-4">
                        {/* Cloud Option */}
                        <div 
                          className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                            selected 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                          onClick={() => handleOptionSelect(itemId, 'single', item.price)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                selected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                              }`}>
                                {selected && <div className="w-2 h-2 bg-white rounded-full"></div>}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-blue-600">☁️</span>
                                <span className="text-sm font-medium text-gray-900">{item.title}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-blue-600">{item.price}</span>
                              <p className="text-xs text-gray-500">/per user per month</p>
                              <p className="text-xs text-gray-500">*Annually Billed</p>
                            </div>
                          </div>
                        </div>

                        {/* Quantity Controls - Only show if selected */}
                        {selected && (
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="text-sm font-medium text-gray-700">Quantity:</span>
                            <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleQuantityChange(itemId, (quantities[itemId] || 1) - 1);
                                }}
                                disabled={item.title === 'Single User'}
                                className={`px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed ${
                                  item.title === 'Single User' ? 'cursor-not-allowed' : 'cursor-pointer'
                                }`}
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                </svg>
                              </button>
                              <span className="px-3 py-1 text-center min-w-[3rem] font-medium">
                                {quantities[itemId] || 1}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleQuantityChange(itemId, (quantities[itemId] || 1) + 1);
                                }}
                                disabled={item.title === 'Single User'}
                                className={`px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed ${
                                  item.title === 'Single User' ? 'cursor-not-allowed' : 'cursor-pointer'
                                }`}
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        )}
                  <button
                          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md ${
                            selected 
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 cursor-pointer' 
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                          onClick={() => selected && handleBuyNow(itemId)}
                          disabled={!selected}
                        >
                          {selected ? 'Get Quotation' : 'Select an option'}
                  </button>
                </div>
              </div>
                  );
                })}
          </div>

              <div className="text-center mt-6">
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
                  <span className="mr-2 text-blue-600">ℹ️</span>
                  <p className="text-sm font-medium text-blue-800">
                    <strong>Important:</strong> Only Applicable for Version 9.0 and above • GST 18% Extra • Terms & Conditions Applied
                  </p>
                </div>
                </div>
                </div>
          )}
              </div>
      </section>

      {/* Footer */}
      <footer className="text-white relative overflow-hidden" style={{ backgroundColor: '#00194c' }}>
        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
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
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            
                            if (isMobile) {
                              window.location.href = 'tel:+919173555942';
                            } else {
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
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            
                            if (isMobile) {
                              window.location.href = 'tel:+918000513252';
                            } else {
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
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            
                            if (isMobile) {
                              window.location.href = 'tel:+917573990004';
                            } else {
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
                            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                            
                            if (isMobile) {
                              window.location.href = 'tel:+917573990005';
                            } else {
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
                          
                          const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                          
                          try {
                            const emailWindow = window.open(mailtoUrl, '_blank');
                            if (!emailWindow) {
                              throw new Error('Popup blocked');
                            }
                          } catch (error) {
                            try {
                              window.location.href = mailtoUrl;
                            } catch (error2) {
                              try {
                                const mailtoLink = document.createElement('a');
                                mailtoLink.href = mailtoUrl;
                                mailtoLink.style.display = 'none';
                                document.body.appendChild(mailtoLink);
                                mailtoLink.click();
                                document.body.removeChild(mailtoLink);
                              } catch (error3) {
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
    </div>
  );
} 