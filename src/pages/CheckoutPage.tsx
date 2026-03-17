import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSilverRate } from '../context/SilverRateContext';
import { Customer } from '../types';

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
      const response = await fetch('http://localhost:5000/api/invoice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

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
        alert('Failed to save invoice. Please try again.');
      }
    } catch (error) {
      console.error('Error saving invoice:', error);
      alert('Error saving invoice. Please check if the backend server is running.');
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
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                <textarea
                  required
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  placeholder="Enter delivery address"
                />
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
            className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold"
          >
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}