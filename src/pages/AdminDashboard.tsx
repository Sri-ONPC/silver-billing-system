import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { DollarSign, Package, Plus, Edit, Trash2, Save, LogOut, ShoppingBag, Receipt, X, BarChart3 } from 'lucide-react';
import { useSilverRate } from '../context/SilverRateContext';
import ProductForm from '../components/ProductForm';
import AdminProductCard from '../components/AdminProductCard';
import AdminReports from '../components/AdminReports';
import { Product, CartItem, Order, Customer } from '../types';

export default function AdminDashboard() {
  const { silverRate, setSilverRate, products, addProduct, updateProduct, deleteProduct, isAdmin, adminLogout } = useSilverRate();
  const navigate = useNavigate();
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();
  const [showProductForm, setShowProductForm] = useState(false);
  const [tempRate, setTempRate] = useState(silverRate.toString());
  const [orders] = useState<any[]>([]);
  const [showOrders, setShowOrders] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'reports'>('products');
  
  // Billing panel state
  const [billingCart, setBillingCart] = useState<CartItem[]>([]);
  const [showBillingPanel, setShowBillingPanel] = useState(false);
  
  // Redirect if not logged in
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleSaveRate = () => {
    const rate = parseFloat(tempRate);
    if (rate > 0) {
      setSilverRate(rate);
      alert('Silver rate updated successfully!');
    }
  };

  const handleAddProduct = (product: Product) => {
    addProduct(product);
    setShowProductForm(false);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleUpdateProduct = (product: Product) => {
    updateProduct(product.id, product);
    setEditingProduct(undefined);
    setShowProductForm(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  // Billing panel functions
  const addToBillingCart = (product: Product) => {
    setBillingCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setShowBillingPanel(true);
  };

  const updateBillingQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromBillingCart(id);
      return;
    }
    setBillingCart(prevCart =>
      prevCart.map(item => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeFromBillingCart = (id: string) => {
    setBillingCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const clearBillingCart = () => {
    setBillingCart([]);
  };

  const generateInvoice = async () => {
    if (billingCart.length === 0) {
      alert('No items in the bill to generate invoice');
      return;
    }

    // Create a dummy customer for billing (in a real app, you'd collect customer details)
    const customer: Customer = {
      name: 'Walk-in Customer',
      phone: 'N/A',
      address: 'N/A',
      paymentMethod: 'Cash'
    };

    const { subtotal, gst, total } = getBillingTotals();

    const invoiceData = {
      customer,
      items: billingCart,
      subtotal,
      gst,
      total,
      silverRate,
      paymentMethod: 'Cash'
    };

    try {
      const response = await fetch('http://localhost:5000/api/invoice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(invoiceData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Invoice created:', result);

        // Create order object for localStorage (for invoice display)
        const order: Order = {
          id: result.invoice.id.toString(),
          customer,
          items: billingCart,
          subtotal,
          gst,
          total,
          silverRate,
          date: new Date(),
          paymentStatus: 'Paid',
          timestamp: Date.now(),
          orderDate: new Date().toISOString()
        };

        // Save to localStorage (same as existing system)
        localStorage.setItem('lastOrder', JSON.stringify(order));

        // Clear the billing cart
        clearBillingCart();
        setShowBillingPanel(false);

        // Navigate to invoice page
        navigate('/invoice');

        alert('Invoice generated successfully!');
      } else {
        const error = await response.json();
        alert('Failed to generate invoice: ' + error.error);
      }
    } catch (error) {
      console.error('Error generating invoice:', error);
      alert('Failed to generate invoice. Please check if the backend server is running.');
    }
  };

  const getBillingTotals = () => {
    const subtotal = billingCart.reduce(
      (sum, item) => sum + ((item.weight * silverRate) + item.makingCharges) * item.quantity,
      0
    );
    const gst = subtotal * 0.03;
    const total = subtotal + gst;
    return { subtotal, gst, total };
  };

  if (showProductForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
            onCancel={() => {
              setShowProductForm(false);
              setEditingProduct(undefined);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <button
            onClick={adminLogout}
            className="flex items-center space-x-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                Silver Rate
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Rate (₹/gm)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={tempRate}
                    onChange={(e) => setTempRate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={handleSaveRate}
                  className="w-full flex items-center justify-center space-x-2 bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Update Rate</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Package className="w-5 h-5 mr-2" />
                Quick Actions
              </h2>
              <div className="space-y-3">
                <button
                  onClick={() => setShowProductForm(true)}
                  className="w-full flex items-center justify-center space-x-2 border border-slate-300 py-2 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
                <button
                  onClick={() => setShowOrders(!showOrders)}
                  className="w-full flex items-center justify-center space-x-2 border border-slate-300 py-2 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{showOrders ? 'Show Products' : 'View Orders'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Billing Panel */}
          {showBillingPanel && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center">
                    <Receipt className="w-5 h-5 mr-2" />
                    Billing Panel
                  </h2>
                  <button
                    onClick={() => setShowBillingPanel(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {billingCart.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No items in bill</p>
                ) : (
                  <div className="space-y-4">
                    <div className="max-h-96 overflow-y-auto space-y-3">
                      {billingCart.map((item) => {
                        const itemTotal = ((item.weight * silverRate) + item.makingCharges) * item.quantity;
                        return (
                          <div key={item.id} className="border border-gray-200 rounded-lg p-3">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium text-sm text-gray-800">{item.name}</h4>
                              <button
                                onClick={() => removeFromBillingCart(item.id)}
                                className="text-red-500 hover:text-red-700 text-xs"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="text-xs text-gray-600 space-y-1">
                              <div>Weight: {item.weight} gm</div>
                              <div>Qty: 
                                <div className="inline-flex items-center ml-1">
                                  <button
                                    onClick={() => updateBillingQuantity(item.id, item.quantity - 1)}
                                    className="w-5 h-5 flex items-center justify-center border border-gray-300 rounded text-xs hover:bg-gray-100"
                                  >
                                    -
                                  </button>
                                  <span className="mx-2 min-w-[20px] text-center">{item.quantity}</span>
                                  <button
                                    onClick={() => updateBillingQuantity(item.id, item.quantity + 1)}
                                    className="w-5 h-5 flex items-center justify-center border border-gray-300 rounded text-xs hover:bg-gray-100"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                              <div>Making: ₹{item.makingCharges}</div>
                              <div>Silver Rate: ₹{silverRate.toFixed(2)}/gm</div>
                              <div>GST: ₹{((item.weight * silverRate) + item.makingCharges) * item.quantity * 0.03}</div>
                              <div className="font-semibold text-gray-800">Total: ₹{itemTotal.toFixed(2)}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="border-t border-gray-200 pt-3">
                      {(() => {
                        const { subtotal, gst, total } = getBillingTotals();
                        return (
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Subtotal:</span>
                              <span>₹{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>GST (3%):</span>
                              <span>₹{gst.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-gray-800 border-t border-gray-300 pt-1">
                              <span>Total:</span>
                              <span>₹{total.toFixed(2)}</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={clearBillingCart}
                        className="w-full py-2 px-3 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                      >
                        Clear Bill
                      </button>
                      <button
                        className="w-full py-2 px-3 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                        onClick={generateInvoice}
                      >
                        Generate Invoice
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className={`${showBillingPanel ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
            <div className="bg-white rounded-lg shadow-md p-6">
              {/* Tabs */}
              <div className="flex border-b border-gray-200 mb-6">
                <button
                  onClick={() => setActiveTab('products')}
                  className={`px-6 py-3 font-medium text-sm flex items-center space-x-2 border-b-2 transition-colors ${
                    activeTab === 'products'
                      ? 'border-gray-900 text-gray-900'
                      : 'border-transparent text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span>Products</span>
                </button>
                <button
                  onClick={() => setActiveTab('reports')}
                  className={`px-6 py-3 font-medium text-sm flex items-center space-x-2 border-b-2 transition-colors ${
                    activeTab === 'reports'
                      ? 'border-gray-900 text-gray-900'
                      : 'border-transparent text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Sales Reports</span>
                </button>
              </div>

              {/* Products Tab */}
              {activeTab === 'products' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-4">
                    Products ({products.length})
                  </h2>

                  {products.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No products available</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {products.map((product) => (
                        <AdminProductCard
                          key={product.id}
                          product={product}
                          onAddToBill={addToBillingCart}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Reports Tab */}
              {activeTab === 'reports' && (
                <div>
                  <AdminReports />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}