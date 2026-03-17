import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSilverRate } from '../context/SilverRateContext';
import { Customer } from '../types';
import { api } from '../services/api';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, getTotals, clearCart, silverRate } = useSilverRate();
  const { subtotal, gst, total } = getTotals();

  const [customer, setCustomer] = useState<Customer>({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'Cash'
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Phone number validation function
  const validatePhoneNumber = (phone: string): string => {
    if (!phone.trim()) {
      return 'Phone number is required';
    }

    // Check if phone contains only digits
    if (!/^\d+$/.test(phone)) {
      return 'Phone number should contain only digits (0-9)';
    }

    // Check if phone is exactly 10 digits
    if (phone.length !== 10) {
      return 'Phone number must be exactly 10 digits';
    }

    return '';
  };

  // Validate all form fields
  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    // Name validation
    if (!customer.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (customer.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    } else if (!/^[a-zA-Z\s]+$/.test(customer.name.trim())) {
      newErrors.name = 'Name should contain only letters and spaces';
    }

    // Phone validation
    const phoneError = validatePhoneNumber(customer.phone);
    if (phoneError) {
      newErrors.phone = phoneError;
    }

    // Address validation
    if (!customer.address.trim()) {
      newErrors.address = 'Delivery address is required';
    } else if (customer.address.trim().length < 10) {
      newErrors.address = 'Address must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle phone number input with real-time validation
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomer({ ...customer, phone: value });

    // Clear phone error when user starts typing
    if (errors.phone) {
      setErrors({ ...errors, phone: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const orderData = {
      customer,
      items: cart,
      subtotal,
      gst,
      total,
      silverRate,
      paymentMethod: customer.paymentMethod
    };

    try {
      const response = await api.post('/invoice', orderData);

      if (response.ok) {
        const result = await response.json();
        // Store the invoice data for the invoice page
        localStorage.setItem('lastOrder', JSON.stringify({
          id: result.invoice.id,
          invoiceNumber: result.invoice.invoiceNumber,
          customer: result.invoice.customer,
          items: result.invoice.items,
          subtotal: result.invoice.subtotal,
          gst: result.invoice.gst,
          total: result.invoice.total,
          silverRate: result.invoice.silverRate,
          paymentMethod: result.invoice.paymentMethod,
          date: new Date(),
          paymentStatus: 'Paid'
        }));

        clearCart();
        navigate('/invoice');
      } else {
        console.error('Failed to save invoice');
        // eslint-disable-next-line no-restricted-globals
        alert('Failed to save invoice. Please try again.');
      }
    } catch (error) {
      console.error('Error saving invoice:', error);
      // eslint-disable-next-line no-restricted-globals
      alert('Error saving invoice. Please check if the backend server is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-50 py-6 sm:py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Customer Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => {
                    setCustomer({ ...customer, name: e.target.value });
                    if (errors.name) {
                      setErrors({ ...errors, name: '' });
                    }
                  }}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">Name should contain only letters and spaces</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={handlePhoneChange}
                  maxLength={10}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter 10-digit phone number"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">Phone number must be exactly 10 digits (numbers only)</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                <textarea
                  required
                  value={customer.address}
                  onChange={(e) => {
                    setCustomer({ ...customer, address: e.target.value });
                    if (errors.address) {
                      setErrors({ ...errors, address: '' });
                    }
                  }}
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent ${
                    errors.address ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter delivery address"
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">Please provide complete delivery address</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method *</label>
                <div className="flex space-x-4">
                  {['Cash', 'UPI', 'Card'].map((method) => (
                    <label key={method} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={customer.paymentMethod === method}
                        onChange={(e) => setCustomer({ ...customer, paymentMethod: e.target.value as Customer['paymentMethod'] })}
                        className="w-4 h-4 text-slate-600"
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (3%):</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-300 pt-2 flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span className="text-gray-900">₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              isSubmitting
                ? 'bg-gray-400 cursor-not-allowed text-gray-200'
                : 'bg-gray-900 text-white hover:bg-gray-800'
            }`}
          >
            {isSubmitting ? 'Processing Order...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}