import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem } from '../types';
import { api } from '../services/api';

// NOTE: Using Unsplash URLs for immediate functionality.
// To use local images later:
// 1. Create folder: src/assets/products/
// 2. Add your images there
// 3. Uncomment the import lines below and replace the URLs in the product array

// import studEarringsImg from "../assets/products/stud-earrings.jpg";
// import bandRingImg from "../assets/products/band-ring.jpg";
// import heartPendantImg from "../assets/products/heart-pendant.jpg";
// import babyKadaImg from "../assets/products/baby-kada.jpg";
// import jhumkasImg from "../assets/products/jhumkas.jpg";
// import curbChainImg from "../assets/products/curb-chain.jpg";
// import celticRingImg from "../assets/products/celtic-ring.jpg";
// import charmBraceletImg from "../assets/products/charm-bracelet.jpg";
// import heavyPayalImg from "../assets/products/heavy-payal.jpg";
// import templeNecklaceImg from "../assets/products/temple-necklace.jpg";
// import ghungrooAnkletImg from "../assets/products/ghungroo-anklet.jpg";
// import plainKadaImg from "../assets/products/plain-kada.jpg";
// import spoonSetImg from "../assets/products/spoon-set.jpg";
// import tumblerImg from "../assets/products/tumbler.jpg";
// import thaliPlateImg from "../assets/products/thali-plate.jpg";
// import fruitBowlImg from "../assets/products/fruit-bowl.jpg";
// import ganeshaIdolImg from "../assets/products/ganesha-idol.jpg";
// import silverLampImg from "../assets/products/silver-lamp.jpg";
// import silverDiyasImg from "../assets/products/silver-diyas.jpg";
// import laxmiIdolImg from "../assets/products/laxmi-idol.jpg";
// import photoFrameImg from "../assets/products/photo-frame.jpg";

interface SilverRateContextType {
  silverRate: number;
  setSilverRate: (rate: number) => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Product) => void;
  deleteProduct: (id: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  getTotals: () => { subtotal: number; gst: number; total: number };
  isAdmin: boolean;
  adminLogin: (username: string, password: string) => boolean;
  adminLogout: () => void;
}

const SilverRateContext = createContext<SilverRateContextType | undefined>(undefined);

// Products using REMOTE URLS (Unsplash)
const defaultProducts: Product[] = [
  // --- RINGS (5 products) ---
  { 
    id: '1', 
    name: 'Classic Silver Band Ring', 
    category: 'Rings',
    price: 1816,
    weight: 6,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80',
    description: 'Elegant sterling silver band ring with polished finish. Perfect for everyday wear.',
    makingCharges: 250 
  },
  { 
    id: '2', 
    name: 'Celtic Design Silver Ring', 
    category: 'Rings',
    price: 2438,
    weight: 8,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa4YDFNNQi7SresjyCaEHUENMvL9BaACPKRw&s',
    description: 'Intricate Celtic knot pattern ring in pure silver. Unique traditional design.',
    makingCharges: 350 
  },
  { 
    id: '3', 
    name: 'Oxidized Silver Ring', 
    category: 'Rings',
    price: 2127,
    weight: 7,
    image: 'https://m.media-amazon.com/images/I/715cRBYEdfL._AC_UY300_.jpg',
    description: 'Vintage oxidized silver ring with antique finish. Bold and stylish statement piece.',
    makingCharges: 300 
  },
  { 
    id: '4', 
    name: 'Stone Studded Silver Ring', 
    category: 'Rings',
    price: 2799,
    weight: 9,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80',
    description: 'Beautiful silver ring adorned with semi-precious stones. Elegant and eye-catching.',
    makingCharges: 450 
  },
  { 
    id: '5', 
    name: 'Vintage Silver Ring', 
    category: 'Rings',
    price: 3010,
    weight: 10,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9q-ekLcBnkmTHOOO52mEe81n18UVbuPjYFQ&s',
    description: 'Classic vintage design silver ring. Timeless elegance for special occasions.',
    makingCharges: 400 
  },

  // --- NECKLACES (5 products) ---
  { 
    id: '6', 
    name: 'Temple Silver Necklace', 
    category: 'Necklaces',
    price: 44150,
    weight: 150,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQKq_Jpx91L4c-ShnlPb_LNbuLOoiIwTGz-Q&s',
    description: 'Traditional temple design necklace in pure silver. Intricate craftsmanship with deity motifs.',
    makingCharges: 5000 
  },
  { 
    id: '7', 
    name: 'Curb Silver Chain', 
    category: 'Necklaces',
    price: 9935,
    weight: 35,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPWtiAcMK3smPIWYnlYy-nhFfLOZ48mQtiiA&s',
    description: 'Sleek curb chain necklace in sterling silver. Versatile and durable design.',
    makingCharges: 800 
  },
  { 
    id: '8', 
    name: 'Silver Heart Pendant Necklace', 
    category: 'Necklaces',
    price: 7125,
    weight: 25,
    image: 'https://m.media-amazon.com/images/I/41Eqfk8gwKL._SL1100_.jpg',
    description: 'Delicate heart pendant on silver chain. Perfect gift for loved ones.',
    makingCharges: 600 
  },
  { 
    id: '9', 
    name: 'Layered Silver Necklace', 
    category: 'Necklaces',
    price: 11340,
    weight: 40,
    image: 'https://jokerandwitch.com/cdn/shop/products/TEJ314_2.jpg?v=1604475305&width=1080',
    description: 'Modern layered design silver necklace. Trendy and fashionable statement piece.',
    makingCharges: 900 
  },
  { 
    id: '10', 
    name: 'Antique Silver Necklace', 
    category: 'Necklaces',
    price: 17160,
    weight: 60,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ930W53pWkhBwW_1JyT3VVJCbFSp_1EkDXaQ&s',
    description: 'Antique finish silver necklace with traditional patterns. Heritage jewelry piece.',
    makingCharges: 1500 
  },

  // --- BRACELETS (5 products) ---
  { 
    id: '11', 
    name: 'Silver Charm Bracelet', 
    category: 'Bracelets',
    price: 7225,
    weight: 25,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3orRvZgNzSzPtDg3vUbHl6o_qHe5FyNshQw&s',
    description: 'Charming bracelet with multiple silver charms. Customizable and personal.',
    makingCharges: 700 
  },
  { 
    id: '12', 
    name: 'Plain Silver Kada', 
    category: 'Bracelets',
    price: 12745,
    weight: 45,
    image: 'https://karizmajewels.in/cdn/shop/products/saaaaaru7001.jpg?v=1675946947',
    description: 'Solid plain silver kada bangle. Traditional and sturdy design.',
    makingCharges: 1000 
  },
  { 
    id: '13', 
    name: 'Baby Silver Kada', 
    category: 'Bracelets',
    price: 2960,
    weight: 10,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSwVJ6krJ-9WJdF-MYqkxgsfziMeboDigt4g&s',
    description: 'Delicate silver kada for babies. Safe and comfortable with smooth edges.',
    makingCharges: 350 
  },
  { 
    id: '14', 
    name: 'Engraved Silver Bangle', 
    category: 'Bracelets',
    price: 8630,
    weight: 30,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOyTDMRefABP--o40ehz_aJHNClc9WvRILWA&s',
    description: 'Beautiful engraved patterns on silver bangle. Artistic and elegant.',
    makingCharges: 800 
  },
  { 
    id: '15', 
    name: 'Twisted Silver Bracelet', 
    category: 'Bracelets',
    price: 5820,
    weight: 20,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYdvUIIkDw_lpXKczvXhaUCebdV590uBZ1mQ&s',
    description: 'Twisted rope design silver bracelet. Modern and sophisticated style.',
    makingCharges: 600 
  },

  // --- EARRINGS (5 products) ---
  { 
    id: '16', 
    name: 'Silver Stud Earrings', 
    category: 'Earrings',
    price: 1505,
    weight: 5,
    image: 'https://siddhisilver.in/cdn/shop/files/pure-silver-oxidised-earrings.jpg',
    description: 'Simple and elegant silver stud earrings. Perfect for daily wear.',
    makingCharges: 200 
  },
  { 
    id: '17', 
    name: 'Oxidized Silver Jhumkas', 
    category: 'Earrings',
    price: 5820,
    weight: 20,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR3DxKSkySHyzvvCR8Jkb9BrET-BS_pZn_vA&s',
    description: 'Traditional oxidized jhumka earrings. Ethnic and beautiful design.',
    makingCharges: 600 
  },
  { 
    id: '18', 
    name: 'Silver Hoop Earrings', 
    category: 'Earrings',
    price: 2388,
    weight: 8,
    image: 'https://highsparksilver.com/cdn/shop/products/12MM-01_3.jpg?v=1771576093',
    description: 'Classic hoop earrings in sterling silver. Versatile and trendy.',
    makingCharges: 300 
  },
  { 
    id: '19', 
    name: 'Temple Design Earrings', 
    category: 'Earrings',
    price: 4415,
    weight: 15,
    image: 'https://images.meesho.com/images/products/612014349/0ii47_512.webp?width=512',
    description: 'Temple jewelry inspired earrings. Traditional South Indian design.',
    makingCharges: 550 
  },
  { 
    id: '20', 
    name: 'Chandbali Silver Earrings', 
    category: 'Earrings',
    price: 3582,
    weight: 12,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3H1wCNq_zrCP3khBc5owFJQM4ufay_frPkA&s',
    description: 'Crescent moon shaped chandbali earrings. Elegant traditional jewelry.',
    makingCharges: 450 
  },

  // --- ANKLETS (5 products) ---
  { 
    id: '21', 
    name: 'Heavy Silver Payal', 
    category: 'Anklets',
    price: 22880,
    weight: 80,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzQUoMsXbZ8z14LO6ghvEa2lUruzJ4WJm4IA&s',
    description: 'Heavy traditional silver payal anklet. Ornate design with ghungroos.',
    makingCharges: 1600 
  },
  { 
    id: '22', 
    name: 'Ghungroo Silver Anklet', 
    category: 'Anklets',
    price: 17160,
    weight: 60,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9aAL8fw04LpYVt8_htL9JYmAv3bkdVdGn4A&s',
    description: 'Silver anklet with musical ghungroo bells. Traditional and melodious.',
    makingCharges: 1500 
  },
  { 
    id: '23', 
    name: 'Simple Silver Anklet', 
    category: 'Anklets',
    price: 11440,
    weight: 40,
    image: 'https://karatcart.com/cdn/shop/products/66014863_1.jpg?v=1644492877',
    description: 'Simple and elegant silver anklet. Comfortable for everyday wear.',
    makingCharges: 1000 
  },
  { 
    id: '24', 
    name: 'Beaded Silver Payal', 
    category: 'Anklets',
    price: 14250,
    weight: 50,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp-Q-WTKGyxY8xNBn1NSxlsQ18LnkVpsZFog&s',
    description: 'Silver payal with decorative beads. Stylish and traditional.',
    makingCharges: 1200 
  },
  { 
    id: '25', 
    name: 'Traditional Silver Anklet', 
    category: 'Anklets',
    price: 20070,
    weight: 70,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe6Tx8EQ9t_CWb19pjIAiyaJ__o4_2kuqRFA&s',
    description: 'Traditional design silver anklet. Heritage jewelry with intricate work.',
    makingCharges: 1800 
  },

  // --- SILVER COINS (5 products) ---
  { 
    id: '26', 
    name: 'Lakshmi Silver Coin 10g', 
    category: 'Silver Coins',
    price: 2710,
    weight: 10,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcKRrGIvssX_x9WPqQPqWGK-TZzSRjVDVSpA&s',
    description: 'Pure silver coin with Goddess Lakshmi engraving. Auspicious for gifting.',
    makingCharges: 100 
  },
  { 
    id: '27', 
    name: 'Ganesha Silver Coin 20g', 
    category: 'Silver Coins',
    price: 5370,
    weight: 20,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhA691qeTy1R4UnxvKpIVjBRAjf-MU0um1tg&s',
    description: 'Silver coin featuring Lord Ganesha. Perfect for religious occasions.',
    makingCharges: 150 
  },
  { 
    id: '28', 
    name: 'Om Silver Coin 5g', 
    category: 'Silver Coins',
    price: 1355,
    weight: 5,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFlUkHYV_sE6Lc5QmZ2JZ-qq37qX4qMTdIJg&s',
    description: 'Small silver coin with Om symbol. Spiritual and meaningful gift.',
    makingCharges: 50 
  },
  { 
    id: '29', 
    name: 'Saraswati Silver Coin 15g', 
    category: 'Silver Coins',
    price: 4035,
    weight: 15,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLStyO2bYZHpJUzrSqk4vnBFAuFyKLYs_Bmg&s',
    description: 'Silver coin with Goddess Saraswati. Ideal for students and scholars.',
    makingCharges: 120 
  },
  { 
    id: '30', 
    name: 'Pure Silver Coin 50g', 
    category: 'Silver Coins',
    price: 13350,
    weight: 50,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEWA-1A76ZVWWVBYknLkKwPFtypymkOJrHiQ&s',
    description: 'Large pure silver coin for investment. 99.9% purity guaranteed.',
    makingCharges: 300 
  }
];

export function SilverRateProvider({ children }: { children: ReactNode }) {
  const [silverRate, setSilverRate] = useState<number>(261.00);
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        if (response.ok) {
          const productsData = await response.json();
          setProducts(productsData);
        } else {
          setProducts(defaultProducts);
        }
      } catch (error) {
        console.log('Error fetching products from API, using local products:', error);
        setProducts(defaultProducts);
      }
    };
    fetchProducts();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const fetchSilverRate = async () => {
      try {
        const response = await fetch('https://api.metals.dev/v1/spot?api_key=demo&metal=silver');
        const data = await response.json();

        if (data.price) {
          const globalPriceUSD = Number(data.price);
          const USD_TO_INR = 83.50;
          const TROY_OZ_TO_GRAMS = 31.1035;
          const INDIAN_MARKET_PREMIUM = 3.1;

          const priceInrPerGram = (globalPriceUSD * USD_TO_INR / TROY_OZ_TO_GRAMS) * INDIAN_MARKET_PREMIUM;
          const finalRate = Math.round(priceInrPerGram * 100) / 100;
          
          setSilverRate(finalRate);
        }
      } catch (error) {
        console.log('API fetch failed, using default Indian rate:', error);
      }
    };

    fetchSilverRate();
  }, []);

  const adminLogin = (username: string, password: string) => {
    if (username === 'admin' && password === 'archana123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdmin(false);
  };

  const addProduct = async (product: Product) => {
    try {
      const response = await api.post('/products', product);
      if (response.ok) {
        const saved = await response.json();
        setProducts(prev => [...prev, { ...product, id: saved.id.toString() }]);
      }
    } catch {
      const newProduct = { ...product, id: Date.now().toString() };
      setProducts(prev => [...prev, newProduct]);
    }
  };

  const updateProduct = async (id: string, updatedProduct: Product) => {
    try {
      await api.put(`/products/${id}`, updatedProduct);
    } catch (e) {
      console.error('Failed to update product on server', e);
    }
    setProducts(prev => prev.map(p => p.id === id ? updatedProduct : p));
  };

  const deleteProduct = async (id: string) => {
    try {
      await api.delete(`/products/${id}`);
    } catch (e) {
      console.error('Failed to delete product on server', e);
    }
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotals = () => {
    const subtotal = cart.reduce(
      (sum, item) => sum + ((item.weight * silverRate) + item.makingCharges) * item.quantity,
      0
    );
    const gst = subtotal * 0.03;
    const total = subtotal + gst;
    return { subtotal, gst, total };
  };

  return (
    <SilverRateContext.Provider
      value={{
        silverRate,
        setSilverRate,
        products,
        setProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getTotals,
        isAdmin,
        adminLogin,
        adminLogout
      }}
    >
      {children}
    </SilverRateContext.Provider>
  );
}

export function useSilverRate() {
  const context = useContext(SilverRateContext);
  if (context === undefined) {
    throw new Error('useSilverRate must be used within a SilverRateProvider');
  }
  return context;
}