import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { clearCart } = useCart();
  
  const [paymentStatus, setPaymentStatus] = useState('processing');
  const [paymentData, setPaymentData] = useState(null);

  const paymentId = searchParams.get('payment_id');
  const orderId = searchParams.get('order_id');
  const status = searchParams.get('status');

  useEffect(() => {
    // Clear cart on successful payment
    if (status === 'success') {
      clearCart();
    }

    // Simulate payment verification
    const verifyPayment = async () => {
      try {
        // In a real implementation, you would call your API to verify the payment
        // const response = await paymentAPI.verifyPayment(paymentId);
        
        // For now, we'll simulate based on URL parameters
        if (status === 'success') {
          setPaymentStatus('success');
          setPaymentData({
            paymentId,
            orderId,
            amount: searchParams.get('amount'),
            method: searchParams.get('method'),
            transactionId: searchParams.get('transaction_id')
          });
        } else if (status === 'failed') {
          setPaymentStatus('failed');
        } else {
          setPaymentStatus('processing');
        }
      } catch (error) {
        console.error('Payment verification error:', error);
        setPaymentStatus('error');
      }
    };

    verifyPayment();
  }, [paymentId, status, clearCart]);

  const handleContinueShopping = () => {
    navigate('/products');
  };

  const handleViewOrders = () => {
    navigate('/orders');
  };

  const handleRetryPayment = () => {
    navigate('/checkout');
  };

  if (paymentStatus === 'processing') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <div className="loading-spinner h-6 w-6"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Verifying Payment
            </h2>
            <p className="text-gray-600">
              Please wait while we verify your payment...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircleIcon className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Payment Successful!
            </h2>
            <p className="text-gray-600 mb-6">
              Your payment has been processed successfully. You will receive a confirmation email shortly.
            </p>

            {paymentData && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Payment Details
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order ID:</span>
                    <span className="font-medium">{paymentData.orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment ID:</span>
                    <span className="font-medium">{paymentData.paymentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-medium">{paymentData.amount} ETB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Method:</span>
                    <span className="font-medium capitalize">{paymentData.method}</span>
                  </div>
                  {paymentData.transactionId && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Transaction ID:</span>
                      <span className="font-medium">{paymentData.transactionId}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={handleViewOrders}
                className="w-full btn-primary"
              >
                View My Orders
              </button>
              <button
                onClick={handleContinueShopping}
                className="w-full btn-secondary"
              >
                Continue Shopping
              </button>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="text-sm font-medium text-blue-900 mb-2">
                What's Next?
              </h4>
              <ul className="text-xs text-blue-800 space-y-1">
                <li>• You'll receive an email confirmation</li>
                <li>• The seller will be notified of your order</li>
                <li>• You can track your order status in your dashboard</li>
                <li>• Payment is held in escrow until delivery</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'failed' || paymentStatus === 'error') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Payment Failed
            </h2>
            <p className="text-gray-600 mb-6">
              {status === 'failed' 
                ? 'Your payment could not be processed. Please try again.'
                : 'There was an error processing your payment. Please contact support if this continues.'
              }
            </p>

            <div className="space-y-3">
              <button
                onClick={handleRetryPayment}
                className="w-full btn-primary"
              >
                Try Again
              </button>
              <button
                onClick={handleContinueShopping}
                className="w-full btn-secondary"
              >
                Continue Shopping
              </button>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
              <h4 className="text-sm font-medium text-yellow-900 mb-2">
                Need Help?
              </h4>
              <p className="text-xs text-yellow-800">
                If you're having trouble with payments, please contact our support team at{' '}
                <a href="mailto:support@simba-marketplace.com" className="underline">
                  support@simba-marketplace.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default PaymentSuccess;
