'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Navigation from '@/components/Navigation';
import LocalSEO from '@/components/LocalSEO';

interface QuotationItem {
  product: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export default function QuotationPage() {
  const searchParams = useSearchParams();
  const [quotationItems, setQuotationItems] = useState<QuotationItem[]>([]);

  useEffect(() => {
    // Get quotation data from URL parameters
    const product = searchParams.get('product');
    const quantity = searchParams.get('quantity') || '1';
    const price = searchParams.get('price') || '0';

    if (product) {
      // Clean the price string by removing ₹ symbol, commas, and spaces
      const cleanPrice = price.replace(/[₹,\s]/g, '');
      const numericPrice = parseFloat(cleanPrice) || 0;
      const numericQuantity = parseInt(quantity) || 1;
      
      // Multiply by 12 months for subscription pricing
      const monthlyPrice = numericPrice;
      const annualPrice = monthlyPrice * 12;
      
      setQuotationItems([{
        product: product,
        quantity: numericQuantity,
        price: monthlyPrice,
        subtotal: numericQuantity * annualPrice // Use annual price for subtotal
      }]);
    }
  }, [searchParams]);

  const calculateSubtotal = () => {
    const subtotal = quotationItems.reduce((sum, item) => sum + item.subtotal, 0);
    return Math.round(subtotal * 100) / 100; // Round to 2 decimal places
  };

  const calculateGST = () => {
    const subtotal = calculateSubtotal();
    const gst = subtotal * 0.18;
    return Math.round(gst * 100) / 100; // Round to 2 decimal places
  };

  const calculateRoundOff = () => {
    const subtotal = calculateSubtotal();
    const gst = calculateGST();
    const total = subtotal + gst;
    const roundedTotal = Math.round(total);
    return Math.round((roundedTotal - total) * 100) / 100; // Round to 2 decimal places
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const gst = calculateGST();
    const total = subtotal + gst;
    return Math.round(total); // Return the rounded total directly
  };

  const handleBack = () => {
    window.history.back();
  };

  const handleGetQuote = () => {
    // Redirect to contact page or quote request form
    window.location.href = '/contact';
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <LocalSEO pageType="software" customLocation="Surat" />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-8">
            <nav className="text-sm text-gray-600 mb-4">
              <span>Home</span>
              <span className="mx-2 text-blue-600">•</span>
              <span className="text-blue-600">Quotation</span>
            </nav>
          </div>

          {/* Main Content */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Quotation</h1>
          </div>

          {/* Quotation Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Product</th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-gray-900">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {quotationItems.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="flex items-center space-x-4">
                        <span>{item.product} X 12 Months</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-right">
                      ₹{item.subtotal.toFixed(2)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Subtotal</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                    ₹{calculateSubtotal().toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">18% GST</td>
                  <td className="px-6 py-4 text-sm text-gray-900 text-right">
                    ₹{calculateGST().toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">Round Off</td>
                  <td className="px-6 py-4 text-sm text-gray-900 text-right">
                    ₹{calculateRoundOff().toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-blue-50">
                  <td className="px-6 py-4 text-lg font-bold text-gray-900">Total</td>
                  <td className="px-6 py-4 text-lg font-bold text-gray-900 text-right">
                    ₹{calculateTotal().toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Back Button */}
          <div className="text-center mt-8">
            <button
              onClick={handleBack}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center mx-auto"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
