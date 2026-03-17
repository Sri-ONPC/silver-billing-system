import { Product } from '../types';
import { ShoppingCart, Plus } from 'lucide-react';
import { useSilverRate } from '../context/SilverRateContext';
import React from 'react';

interface AdminProductCardProps {
  product: Product;
  onAddToBill: (product: Product) => void;
}

export default function AdminProductCard({ product, onAddToBill }: AdminProductCardProps) {
  const { silverRate } = useSilverRate();
  const [isAdding, setIsAdding] = React.useState(false);

  const handleAddToBill = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAdding) return;

    setIsAdding(true);
    onAddToBill(product);
    setTimeout(() => setIsAdding(false), 1000);
  };

  const currentPrice = (product.weight * silverRate) + product.makingCharges;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100">
      <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/400x400?text=Silver+Jewellery';
          }}
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-800 text-xs px-3 py-1.5 rounded-full shadow-md font-medium">
          {product.category}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 min-h-[3.5rem]">{product.name}</h3>

        <div className="space-y-1 mb-3 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Weight:</span>
            <span>{product.weight}g</span>
          </div>
          <div className="flex justify-between">
            <span>Making:</span>
            <span>₹{product.makingCharges}</span>
          </div>
          <div className="flex justify-between">
            <span>Silver Rate:</span>
            <span>₹{silverRate.toFixed(2)}/g</span>
          </div>
        </div>

        <div className="text-xl font-bold text-slate-800 mb-3">
          ₹{currentPrice.toLocaleString()}
        </div>

        <button
          onClick={handleAddToBill}
          disabled={isAdding}
          className={`w-full ${
            isAdding ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
          } text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 font-medium shadow-md hover:shadow-lg disabled:cursor-not-allowed`}
        >
          <Plus className="w-4 h-4" />
          {isAdding ? 'Added!' : 'Add to Bill'}
        </button>
      </div>
    </div>
  );
}