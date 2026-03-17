import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSilverRate } from '../context/SilverRateContext';
import InvoiceTemplate from '../components/InvoiceTemplate';
import { Order } from '../types';

export default function InvoicePage() {
  const navigate = useNavigate();
  const { silverRate } = useSilverRate();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const orderData = localStorage.getItem('lastOrder');
    if (orderData) {
      setOrder(JSON.parse(orderData));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handlePrint = () => {
    window.print();
  };

  if (!order) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6 no-print">
          <button
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-gray-800"
          >
            ← Back to Home
          </button>
          <button
            onClick={handlePrint}
            className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Print Invoice
          </button>
        </div>
        <InvoiceTemplate order={order} silverRate={silverRate} />
      </div>
    </div>
  );
}