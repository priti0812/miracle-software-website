'use client';

import QRCode from 'qrcode';
import { useEffect, useState } from 'react';

interface QRCodeProps {
  upiId: string;
  amount: number;
  name?: string;
}

export default function QRCodeComponent({ upiId, amount, name = 'Miracle Software' }: QRCodeProps) {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');

  useEffect(() => {
    const generateQRCode = async () => {
      try {
        // Create UPI payment URL
        const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;
        
        // Generate QR code
        const dataUrl = await QRCode.toDataURL(upiUrl, {
          width: 200,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });
        
        setQrCodeDataUrl(dataUrl);
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    };

    generateQRCode();
  }, [upiId, amount, name]);

  if (!qrCodeDataUrl) {
    return (
      <div className="w-48 h-48 bg-gray-200 rounded-lg mx-auto mb-4 flex items-center justify-center">
        <span className="text-gray-500">Generating QR Code...</span>
      </div>
    );
  }

  return (
    <div className="text-center">
      <img 
        src={qrCodeDataUrl} 
        alt="UPI QR Code" 
        className="w-48 h-48 mx-auto mb-4 rounded-lg border-2 border-gray-300"
      />
    </div>
  );
}
