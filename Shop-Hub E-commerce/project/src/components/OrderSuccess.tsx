import React from 'react';
import { CheckCircle, Package, Download } from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessProps {
  order: Order;
  onContinueShopping: () => void;
}

export function OrderSuccess({ order, onContinueShopping }: OrderSuccessProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="mb-8">
        <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-lg text-gray-600">
          Thank you for your purchase. Your order has been successfully placed.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Order Details</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="text-left">
            <p className="text-sm text-gray-600 mb-1">Order Number</p>
            <p className="font-semibold">#{order.id}</p>
          </div>
          <div className="text-left">
            <p className="text-sm text-gray-600 mb-1">Order Date</p>
            <p className="font-semibold">
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="text-left">
            <p className="text-sm text-gray-600 mb-1">Total Amount</p>
            <p className="font-semibold text-green-600">${order.total.toFixed(2)}</p>
          </div>
          <div className="text-left">
            <p className="text-sm text-gray-600 mb-1">Status</p>
            <span className="inline-flex px-2 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full">
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="font-semibold mb-4 text-left">Items Ordered</h3>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="text-left">
                    <p className="font-medium text-sm">{item.product.name}</p>
                    <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 mb-8">
        <div className="flex items-center justify-center mb-4">
          <Package className="h-8 w-8 text-blue-600 mr-3" />
          <h3 className="text-lg font-semibold text-blue-900">What's Next?</h3>
        </div>
        <div className="text-left space-y-2 text-sm text-blue-800">
          <p>• You'll receive an email confirmation shortly</p>
          <p>• We'll send you tracking information once your order ships</p>
          <p>• Estimated delivery: 3-5 business days</p>
          <p>• Questions? Contact our support team</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onContinueShopping}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Continue Shopping
        </button>
        <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center">
          <Download className="h-5 w-5 mr-2" />
          Download Receipt
        </button>
      </div>
    </div>
  );
}