import { Minus, Plus, Trash2 } from 'lucide-react';
import { useSilverRate } from '../context/SilverRateContext';
import { calculatePrice } from '../utils/calculatePrice';
import { CartItem as CartItemType } from '../types';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { silverRate, updateQuantity, removeFromCart } = useSilverRate();
  const price = calculatePrice(item.weight, silverRate, item.makingCharges);
  const itemTotal = price * item.quantity;

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 flex items-center gap-4">
      <div className="bg-gray-200 border-2 border-dashed rounded-lg w-20 h-20 flex-shrink-0 flex items-center justify-center">
        {item.image ? (
          <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
        ) : (
          <span className="text-gray-400 text-xs">No Image</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-800 truncate">{item.name}</h4>
        <p className="text-sm text-gray-600">{item.weight} gm × ₹{silverRate.toFixed(2)}/gm</p>
        <p className="text-sm text-gray-500">Making: ₹{item.makingCharges}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-8 text-center font-medium">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="text-right">
        <p className="font-bold text-gray-900">₹{itemTotal.toFixed(2)}</p>
      </div>
      <button
        onClick={() => removeFromCart(item.id)}
        className="text-red-500 hover:text-red-700 p-2"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
}