import React from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircleIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const PaymentCancel = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  const handleRetryPayment = () => {
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
            <XCircleIcon className="h-8 w-8 text-yellow-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Payment Cancelled
          </h2>
          <p className="text-gray-600 mb-6">
            Your payment was cancelled. No charges have been made to your account.
          </p>

          <div className="space-y-3">
            <button
              onClick={handleRetryPayment}
              className="w-full btn-primary"
            >
              Try Payment Again
            </button>
            <button
              onClick={handleContinueShopping}
              className="w-full btn-secondary"
            >
              Continue Shopping
            </button>
            <button
              onClick={handleGoBack}
              className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Go Back
            </button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-medium text-blue-900 mb-2">
              Payment Methods Available
            </h4>
            <div className="text-xs text-blue-800 space-y-1">
              <div className="flex items-center space-x-2">
                <span>📱</span>
                <span>Telebirr Mobile Money</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🏦</span>
                <span>CBE Birr Mobile Banking</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>💳</span>
                <span>Amole Digital Wallet</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🏛️</span>
                <span>Bank Transfer</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>💰</span>
                <span>Cash on Delivery</span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              Need Help?
            </h4>
            <p className="text-xs text-gray-600">
              If you're having trouble with payments, please contact our support team at{' '}
              <a href="mailto:support@simba-marketplace.com" className="text-primary-600 underline">
                support@simba-marketplace.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;
