'use client';

import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import LocalSEO from '@/components/LocalSEO';
import { useState } from 'react';



// Email handler with immediate fallback
const handleEmailClick = (email: string) => {
  console.log('Email clicked:', email);
  
  // Try mailto first
  try {
    const mailtoLink = `mailto:${email}`;
    console.log('Attempting mailto link:', mailtoLink);
    
    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = mailtoLink;
    link.style.display = 'none';
    document.body.appendChild(link);
    
    // Trigger the click
    link.click();
    
    // Clean up
    document.body.removeChild(link);
    
    console.log('Mailto link triggered successfully');
    
    // Check if we're still on the same page after a short delay
    setTimeout(() => {
      // If the page URL contains mailto:, it means the email client didn't open
      if (window.location.href.includes('mailto:')) {
        console.log('Mailto failed - showing fallback');
        showEmailFallback(email);
      }
    }, 1000);
    
  } catch (error) {
    console.error('Error with mailto link:', error);
    showEmailFallback(email);
  }
};

// Fallback function to show email options
const showEmailFallback = (email: string) => {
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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    if (formData.phone.trim() && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || undefined,
          message: formData.message.trim(),
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: result.message || 'Thank you for your message! We will get back to you within 24 hours.'
        });
        // Reset form on success
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          message: ''
        });
        setErrors({});
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.error || 'Failed to send message. Please try again.'
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <>
      <LocalSEO pageType="contact" customLocation="Surat" />
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-16 pb-40 text-white overflow-hidden">
        {/* Contact Hero Background */}
        <div className="absolute inset-0">
          <Image
            src="/images/contact.jpg"
            alt="Contact Hero Background"
            fill
            className="object-cover object-center"
            priority
            quality={100}
            sizes="100vw"
            style={{
              filter: 'brightness(0.6) contrast(1.1)',
              opacity: 1,
              objectPosition: 'center center',
              objectFit: 'cover'
            }}
          />
          {/* Light Dark Overlay for Better Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/50"></div>
        </div>
        
        {/* Animated Cartoons */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-yellow-400/40 to-orange-400/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-purple-400/40 to-pink-400/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-r from-blue-400/40 to-cyan-400/40 rounded-full blur-2xl animate-pulse delay-500"></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-gradient-to-r from-green-400/40 to-emerald-400/40 rounded-full blur-2xl animate-pulse delay-1500"></div>
        <div className="absolute top-1/4 right-1/3 w-16 h-16 bg-gradient-to-r from-red-400/30 to-pink-400/30 rounded-full blur-xl animate-pulse delay-3000"></div>

        <div className="relative z-10 container mx-auto px-4 pt-0 pb-20 mt-0">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-12">
              <span className="mr-2">✨</span>
              <span>Get In Touch</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              <span className="block mb-4">Let's Connect</span>
              <span className="block text-2xl md:text-3xl font-light text-gray-300">We're Here to Help</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-100 mb-12 max-w-4xl mx-auto leading-relaxed">
              Ready to transform your business with Miracle Software? 
                Our expert team is here to guide you through every step. 
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form - Send a Message Section */}
      <section className="contact-form-section py-16 bg-gray-50">
        <div className="contact-form-container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="contact-form-title text-xl font-semibold mb-6 text-center text-gray-900">Send us a Message</h3>
          <form onSubmit={handleSubmit} className="contact-form space-y-6">
              <div className="contact-form-grid grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="contact-form-field">
                <label htmlFor="firstName" className="contact-form-label block text-sm font-medium mb-2 text-gray-700">
                  First Name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="contact-form-input w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your first name"
                  required
                />
                {errors.firstName && (
                  <p className="contact-form-error text-red-600 text-sm mt-1">{errors.firstName}</p>
                )}
                </div>
                <div className="contact-form-field">
                <label htmlFor="lastName" className="contact-form-label block text-sm font-medium mb-2 text-gray-700">
                  Last Name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="contact-form-input w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your last name"
                  required
                />
                {errors.lastName && (
                  <p className="contact-form-error text-red-600 text-sm mt-1">{errors.lastName}</p>
                )}
                </div>
              </div>
              <div className="contact-form-field">
              <label htmlFor="email" className="contact-form-label block text-sm font-medium mb-2 text-gray-700">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="contact-form-input w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your email address"
                required
              />
              {errors.email && (
                <p className="contact-form-error text-red-600 text-sm mt-1">{errors.email}</p>
              )}
              </div>
              <div className="contact-form-field">
              <label htmlFor="phone" className="contact-form-label block text-sm font-medium mb-2 text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="contact-form-input w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your phone number"
              />
              {errors.phone && (
                <p className="contact-form-error text-red-600 text-sm mt-1">{errors.phone}</p>
              )}
              </div>
              <div className="contact-form-field">
              <label htmlFor="message" className="contact-form-label block text-sm font-medium mb-2 text-gray-700">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="contact-form-textarea w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                placeholder="Tell us about your requirements..."
                required
              ></textarea>
              {errors.message && (
                <p className="contact-form-error text-red-600 text-sm mt-1">{errors.message}</p>
              )}
              </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="contact-form-button w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                'Send Message'
              )}
              </button>
            </form>
          
          {submitStatus.type && (
            <div className={`mt-6 p-4 rounded-lg ${
              submitStatus.type === 'success' 
                ? 'bg-green-100 border border-green-400 text-green-800' 
                : 'bg-red-100 border border-red-400 text-red-800'
            }`}>
              {submitStatus.message}
            </div>
          )}
        </div>
      </section>

      {/* Contact Information Section - Contact Our Support Team */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Need Help? Contact Our Support Team</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              We are a premium authorized distributor of Miracle Accounting Software. 
              Our expert team is here to help you with any questions or support you need.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Sales Support Card */}
            <div className="bg-white/5 rounded-lg p-6 border border-gray-700">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white">Sales Support</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center mr-3">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <a href="tel:+919173555942" className="text-gray-300 hover:text-white transition-colors">
                    +91 91735 55942
                  </a>
                </div>
                
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center mr-3">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <a href="tel:+918000513252" className="text-gray-300 hover:text-white transition-colors">
                    +91 80005 13252
                  </a>
                </div>
                
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center mr-3">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <a href="mailto:adityatechnologies9@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                    adityatechnologies9@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Technical Support Card */}
            <div className="bg-white/5 rounded-lg p-6 border border-gray-700">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white">Technical Support</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center mr-3">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <a href="tel:+917573990004" className="text-gray-300 hover:text-white transition-colors">
                    +91 75739 90004
                  </a>
                </div>
                
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center mr-3">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <a href="tel:+917573990005" className="text-gray-300 hover:text-white transition-colors">
                    +91 75739 90005
                  </a>
                </div>
                
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center mr-3">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-gray-300">Office Time: 10am - 7pm</span>
                </div>
              </div>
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
                    206, Ram Nivas Complex, Above Mafatlal Shop, Opp. Geeta bakery, Mini bazar, Varachha Main Road, SURAT 395006.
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