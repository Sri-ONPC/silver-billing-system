import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Receipt, Plus, Minus, RefreshCw } from 'lucide-react';
import { useSilverRate } from '../context/SilverRateContext';

export default function HomePage() {
  const { silverRate, products, cart, addToCart, updateQuantity, removeFromCart, clearCart, getTotals } = useSilverRate();
  const navigate = useNavigate();
  const { subtotal, gst, total } = getTotals();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Extract unique categories
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  // Filter products by category
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleAddToBill = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleGenerateInvoice = () => {
    if (cart.length > 0) {
      navigate('/checkout');
    }
  };

  const handleClearBill = () => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm('Clear entire bill? This action cannot be undone.')) {
      clearCart();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 text-white py-4 px-6 shadow-lg">
        <div className="max-w-full mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">⚙️ POS Billing System</h1>
            <p className="text-slate-400 text-sm">Archana Jewel Palace</p>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <p className="text-slate-400 text-xs">Current Silver Rate</p>
              <p className="text-emerald-400 text-lg font-bold">₹{silverRate.toFixed(2)}/gm</p>
            </div>
            <div className="w-px h-12 bg-slate-700"></div>
            <div className="text-right">
              <p className="text-slate-400 text-xs">Items in Bill</p>
              <p className="text-white text-lg font-bold">{cart.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 gap-4 p-4">
        {/* Left Side - Product Catalog */}
        <div className="flex-1">
          {/* Category Filter */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Product Categories</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-slate-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 bg-white rounded-lg shadow-md p-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="border border-gray-200 rounded-lg p-3 hover:shadow-lg transition-shadow duration-200 flex flex-col"
              >
                <div className="h-32 bg-gray-100 rounded mb-2 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/150?text=No+Image';
                    }}
                  />
                </div>
                <h3 className="text-xs font-semibold text-gray-800 line-clamp-2 mb-1">{product.name}</h3>
                <p className="text-xs text-gray-600 mb-1">
                  <span className="text-slate-700 font-medium">₹{product.price.toLocaleString()}</span>
                </p>
                <p className="text-xs text-gray-500 mb-2">{product.weight}g | ₹{product.makingCharges} making</p>
                <button
                  onClick={(e) => handleAddToBill(e, product)}
                  className="mt-auto bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-2 rounded text-xs font-semibold transition-colors"
                >
                  + Add to Bill
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Current Bill */}
        <div className="w-96 flex flex-col">
          {/* Bill Header */}
          <div className="bg-slate-900 text-white rounded-t-lg p-4 shadow-lg">
            <h2 className="text-lg font-bold">Current Bill</h2>
            <p className="text-slate-400 text-xs">Items to be invoiced</p>
          </div>

          {/* Bill Items */}
          <div className="flex-1 bg-white overflow-y-auto shadow-lg">
            {cart.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                <p className="text-sm">No items in bill</p>
                <p className="text-xs text-gray-400 mt-1">Click 'Add to Bill' to start</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {cart.map((item, index) => (
                  <div key={item.id} className="p-3 hover:bg-gray-50">
                    <div className="flex justify-between mb-1">
                      <h4 className="text-sm font-semibold text-gray-800 flex-1 line-clamp-1">{item.name}</h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs text-gray-600 mb-2">
                      {item.weight}g × ₹{silverRate.toFixed(0)}/gm + ₹{item.makingCharges} making = ₹
                      {((item.weight * silverRate) + item.makingCharges).toFixed(0)}/pc
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 rounded"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center font-semibold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 rounded"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-gray-900">
                          ₹{(((item.weight * silverRate) + item.makingCharges) * item.quantity).toFixed(0)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bill Summary */}
          <div className="bg-white border-t border-gray-200 p-4 shadow-lg">
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-700">Subtotal:</span>
                <span className="font-semibold text-gray-900">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">GST (3%):</span>
                <span className="font-semibold text-gray-900">₹{gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-300 pt-2">
                <span className="text-lg font-bold text-gray-900">Total:</span>
                <span className="text-lg font-bold text-emerald-600">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleClearBill}
                disabled={cart.length === 0}
                className="flex-1 bg-gray-400 hover:bg-gray-500 disabled:bg-gray-300 text-white py-2 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Clear
              </button>
              <button
                onClick={handleGenerateInvoice}
                disabled={cart.length === 0}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white py-2 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Receipt className="w-4 h-4" />
                Generate Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}