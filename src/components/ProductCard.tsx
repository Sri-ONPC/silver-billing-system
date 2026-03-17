import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';
import { useSilverRate } from '../context/SilverRateContext';
import { useNavigate } from 'react-router-dom';
import React from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useSilverRate();
  const navigate = useNavigate();
  const [isAdding, setIsAdding] = React.useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAdding) return;
    
    setIsAdding(true);
    addToCart(product, 1);
    setTimeout(() => setIsAdding(false), 1000);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100 cursor-pointer"
    >
      <div className="relative h-64 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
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

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2 min-h-[3.5rem]">{product.name}</h3>
        
        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-bold text-slate-800">
            ₹{product.price.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
            {product.weight}g
          </div>
        </div>
        
        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`w-full ${
            isAdding ? 'bg-green-600' : 'bg-slate-800 hover:bg-slate-900'
          } text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 font-medium shadow-md hover:shadow-lg disabled:cursor-not-allowed`}
        >
          <ShoppingCart className="w-5 h-5" />
          {isAdding ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}