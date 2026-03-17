import { format } from 'date-fns';
import { Order } from '../types';
import { calculatePrice } from '../utils/calculatePrice';

interface InvoiceTemplateProps {
  order: Order;
  silverRate: number;
}

export default function InvoiceTemplate({ order, silverRate }: InvoiceTemplateProps) {
  return (
    <div className="bg-white w-80 mx-auto p-6 shadow-lg print:shadow-none">
      <div className="text-center border-b-2 border-gray-800 pb-4 mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Archana Jewel Palace</h1>
        <p className="text-sm text-gray-600">Exquisite Silver Jewellery Since 1985</p>
        <p className="text-xs text-gray-500 mt-1">📞 +91 98765 43210 | ✉️ info@archanajewel.com</p>
      </div>

      <div className="mb-4 text-sm">
        <p><strong>Invoice No:</strong> {order.id}</p>
        <p><strong>Date:</strong> {format(new Date(order.date), 'dd MMM yyyy, HH:mm')}</p>
      </div>

      <div className="bg-gray-50 p-3 rounded-lg mb-4 text-sm">
        <p className="font-semibold text-gray-700 mb-1">Customer Details:</p>
        <p>{order.customer.name}</p>
        <p>{order.customer.phone}</p>
        <p className="text-gray-600">{order.customer.address}</p>
        <p className="mt-1"><strong>Payment:</strong> {order.customer.paymentMethod}</p>
      </div>

      <table className="w-full text-sm mb-4">
        <thead>
          <tr className="border-b border-gray-300">
            <th className="text-left py-2">Item</th>
            <th className="text-right py-2">Wt</th>
            <th className="text-right py-2">Rate</th>
            <th className="text-right py-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => {
            const price = calculatePrice(item.weight, silverRate, item.makingCharges);
            return (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="py-2">
                  {item.name}
                  <br />
                  <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                </td>
                <td className="text-right py-2">{item.weight}g</td>
                <td className="text-right py-2">₹{price.toFixed(0)}</td>
                <td className="text-right py-2">₹{(price * item.quantity).toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="border-t-2 border-gray-800 pt-3 space-y-1 text-sm">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>₹{order.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>GST (3%):</span>
          <span>₹{order.gst.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold">
          <span>Total:</span>
          <span>₹{order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-gray-600">
        <p className="font-semibold">Thank you for your purchase!</p>
        <p className="text-xs mt-1">Visit us again for exquisite silver jewellery</p>
      </div>
    </div>
  );
}