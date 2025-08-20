'use client';

import { useEffect } from 'react';

interface CustomAlertProps {
  isOpen: boolean;
  message: string;
  onClose: () => void;
  type?: 'info' | 'warning' | 'error' | 'success';
}

export default function CustomAlert({ isOpen, message, onClose, type = 'info' }: CustomAlertProps) {
  console.log('CustomAlert render:', { isOpen, message, type });
  
  if (!isOpen) {
    console.log('CustomAlert not rendering - isOpen is false');
    return null;
  }

  console.log('CustomAlert rendering modal');

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-200 rounded-lg shadow-xl max-w-md w-full mx-auto p-6">
        <h3 className="text-lg font-bold mb-4">Custom Alert - {type}</h3>
        <p className="mb-6">{message}</p>
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
