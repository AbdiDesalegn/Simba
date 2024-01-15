import React, { useState } from 'react';
import { 
  DevicePhoneMobileIcon,
  BuildingLibraryIcon,
  CreditCardIcon,
  BanknotesIcon,
  QrCodeIcon
} from '@heroicons/react/24/outline';

const EthiopianPaymentMethods = ({ onSelectMethod, selectedMethod, amount }) => {
  const [showQRCode, setShowQRCode] = useState(false);

  const paymentMethods = [
    {
      id: 'telebirr',
      name: 'Telebirr',
      icon: DevicePhoneMobileIcon,
      description: 'Pay with Telebirr mobile money',
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      borderColor: 'border-blue-200',
      bgColor: 'bg-blue-50',
      fees: '0.5% fee',
      minAmount: 1,
      maxAmount: 100000,
      popular: true
    },
    {
      id: 'cbe_birr',
      name: 'CBE Birr',
      icon: BuildingLibraryIcon,
      description: 'Pay with CBE Birr mobile banking',
      color: 'bg-green-500',
      textColor: 'text-green-600',
      borderColor: 'border-green-200',
      bgColor: 'bg-green-50',
      fees: '0.5% fee',
      minAmount: 1,
      maxAmount: 100000
    },
    {
      id: 'amole',
      name: 'Amole',
      icon: CreditCardIcon,
      description: 'Pay with Amole digital wallet',
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
      borderColor: 'border-purple-200',
      bgColor: 'bg-purple-50',
      fees: '0.3% fee',
      minAmount: 1,
      maxAmount: 50000
    },
    {
      id: 'bank_transfer',
      name: 'Bank Transfer',
      icon: BuildingLibraryIcon,
      description: 'Direct bank transfer',
      color: 'bg-gray-500',
      textColor: 'text-gray-600',
      borderColor: 'border-gray-200',
      bgColor: 'bg-gray-50',
      fees: '5 ETB fixed fee',
      minAmount: 10,
      maxAmount: 1000000
    },
    {
      id: 'cash_on_delivery',
      name: 'Cash on Delivery',
      icon: BanknotesIcon,
      description: 'Pay when you receive your order',
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
      borderColor: 'border-yellow-200',
      bgColor: 'bg-yellow-50',
      fees: 'No additional fees',
      minAmount: 1,
      maxAmount: 10000,
      note: 'Available for orders under 10,000 ETB'
    }
  ];

  const calculateFees = (methodId) => {
    const method = paymentMethods.find(m => m.id === methodId);
    if (!method) return 0;

    if (method.id === 'bank_transfer') {
      return 5; // Fixed 5 ETB fee
    } else if (method.id === 'cash_on_delivery') {
      return 0; // No fees
    } else {
      // Percentage fees
      const percentage = method.id === 'amole' ? 0.3 : 0.5;
      return Math.round(amount * percentage / 100 * 100) / 100;
    }
  };

  const getTotalAmount = (methodId) => {
    return amount + calculateFees(methodId);
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Choose Payment Method
        </h3>
        <p className="text-sm text-gray-600">
          Select your preferred payment method to complete your order
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paymentMethods.map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;
          const fees = calculateFees(method.id);
          const total = getTotalAmount(method.id);
          const isAvailable = amount >= method.minAmount && amount <= method.maxAmount;

          return (
            <div
              key={method.id}
              className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                isSelected
                  ? `${method.borderColor} ${method.bgColor} ring-2 ring-primary-500`
                  : 'border-gray-200 hover:border-gray-300'
              } ${!isAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={() => isAvailable && onSelectMethod(method.id)}
            >
              {method.popular && (
                <div className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
                  Popular
                </div>
              )}

              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${method.color} ${isSelected ? 'ring-2 ring-white' : ''}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-medium ${method.textColor}`}>
                      {method.name}
                    </h4>
                    <span className="text-xs text-gray-500">
                      {method.fees}
                    </span>
                  </div>
                  
                  <p className="text-xs text-gray-600 mt-1">
                    {method.description}
                  </p>

                  {method.note && (
                    <p className="text-xs text-yellow-600 mt-1">
                      {method.note}
                    </p>
                  )}

                  {isSelected && (
                    <div className="mt-2 p-2 bg-white rounded border">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal:</span>
                        <span>{amount.toFixed(2)} ETB</span>
                      </div>
                      {fees > 0 && (
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Fees:</span>
                          <span>{fees.toFixed(2)} ETB</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm font-semibold border-t pt-1 mt-1">
                        <span>Total:</span>
                        <span>{total.toFixed(2)} ETB</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {!isAvailable && (
                <div className="mt-2 text-xs text-red-600">
                  {amount < method.minAmount 
                    ? `Minimum amount: ${method.minAmount} ETB`
                    : `Maximum amount: ${method.maxAmount.toLocaleString()} ETB`
                  }
                </div>
              )}
            </div>
          );
        })}
      </div>

      {selectedMethod && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">
                Payment Summary
              </h4>
              <p className="text-sm text-gray-600">
                {paymentMethods.find(m => m.id === selectedMethod)?.name}
              </p>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-gray-900">
                {getTotalAmount(selectedMethod).toFixed(2)} ETB
              </div>
              {calculateFees(selectedMethod) > 0 && (
                <div className="text-sm text-gray-600">
                  (includes {calculateFees(selectedMethod).toFixed(2)} ETB fees)
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedMethod && ['telebirr', 'cbe_birr', 'amole'].includes(selectedMethod) && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <QrCodeIcon className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">
              QR Code Payment Available
            </span>
          </div>
          <p className="text-xs text-blue-700 mt-1">
            You can scan a QR code with your mobile app for faster payment
          </p>
        </div>
      )}
    </div>
  );
};

export default EthiopianPaymentMethods;
