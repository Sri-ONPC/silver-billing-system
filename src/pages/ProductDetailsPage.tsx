import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSilverRate } from '../context/SilverRateContext';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { Product } from '../types';

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, silverRate, addToCart } = useSilverRate();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, [id, products]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center">
        <p className="text-gray-500">Product not found</p>
      </div>
    );
  }

  const estimatedPrice = (product.weight * silverRate) + product.makingCharges;

  const handleAddToCart = () => {
    addToCart(product, 1);
    // eslint-disable-next-line no-restricted-globals
    alert('Product added to cart!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
            {/* Product Image */}
            <div className="relative h-96 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/600x600?text=Silver+Jewellery';
                }}
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-slate-800 px-4 py-2 rounded-full shadow-md font-medium">
                {product.category}
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
              
              <p className="text-gray-600 mb-6">{product.description}</p>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Weight:</span>
                  <span className="font-semibold text-gray-800">{product.weight} grams</span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Making Charges:</span>
                  <span className="font-semibold text-gray-800">₹{product.makingCharges}</span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Silver Rate:</span>
                  <span className="font-semibold text-emerald-600">₹{silverRate.toFixed(2)}/gm</span>
                </div>

                <div className="flex justify-between items-center py-4 bg-slate-50 rounded-lg px-4">
                  <span className="text-lg font-semibold text-gray-800">Estimated Price:</span>
                  <span className="text-3xl font-bold text-slate-800">₹{estimatedPrice.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-auto space-y-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-slate-800 hover:bg-slate-900 text-white py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>

                <button
                  onClick={() => {
                    handleAddToCart();
                    navigate('/cart');
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 px-6 rounded-xl transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                >
                  Buy Now
                </button>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Final price may vary based on current silver rates at the time of purchase.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
