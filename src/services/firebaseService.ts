import { database } from '../firebase.js';
import { ref, push, set, get, update, remove, onValue } from 'firebase/database';
import { Product, CartItem, Order } from '../types';

// Product Operations
export const addProductToFirebase = async (product: Omit<Product, 'id'>) => {
  const productsRef = ref(database, 'products');
  const newProductRef = push(productsRef);
  const productWithId = { ...product, id: newProductRef.key };
  await set(newProductRef, productWithId);
  return productWithId;
};

export const updateProductInFirebase = async (productId: string, product: Product) => {
  const productRef = ref(database, `products/${productId}`);
  await set(productRef, product);
};

export const deleteProductFromFirebase = async (productId: string) => {
  const productRef = ref(database, `products/${productId}`);
  await remove(productRef);
};

export const getProductsFromFirebase = async (): Promise<Product[]> => {
  const productsRef = ref(database, 'products');
  const snapshot = await get(productsRef);
  if (snapshot.exists()) {
    const productsObj = snapshot.val();
    return Object.values(productsObj);
  }
  return [];
};

export const subscribeToProducts = (callback: (products: Product[]) => void) => {
  const productsRef = ref(database, 'products');
  return onValue(productsRef, (snapshot) => {
    if (snapshot.exists()) {
      const productsObj = snapshot.val();
      callback(Object.values(productsObj));
    } else {
      callback([]);
    }
  });
};

// Cart Operations
export const addToCartInFirebase = async (cartItem: CartItem) => {
  console.log('Adding to cart in Firebase:', cartItem);
  const cartRef = ref(database, 'cart');
  const newCartRef = push(cartRef);
  const cartItemWithData = {
    cartId: newCartRef.key,
    productId: cartItem.id,
    productName: cartItem.name,
    price: cartItem.price,
    quantity: cartItem.quantity,
    image: cartItem.image,
    weight: cartItem.weight,
    makingCharges: cartItem.makingCharges,
    category: cartItem.category,
    description: cartItem.description,
    timestamp: Date.now()
  };
  await set(newCartRef, cartItemWithData);
  console.log('Cart item added successfully:', cartItemWithData);
  return cartItemWithData;
};

export const updateCartItemInFirebase = async (cartId: string, quantity: number) => {
  const cartItemRef = ref(database, `cart/${cartId}`);
  await update(cartItemRef, { quantity });
};

export const removeCartItemFromFirebase = async (cartId: string) => {
  const cartItemRef = ref(database, `cart/${cartId}`);
  await remove(cartItemRef);
};

export const clearCartInFirebase = async () => {
  const cartRef = ref(database, 'cart');
  await remove(cartRef);
};

export const getCartFromFirebase = async () => {
  const cartRef = ref(database, 'cart');
  const snapshot = await get(cartRef);
  if (snapshot.exists()) {
    const cartObj = snapshot.val();
    return Object.values(cartObj);
  }
  return [];
};

export const subscribeToCart = (callback: (cart: any[]) => void) => {
  const cartRef = ref(database, 'cart');
  console.log('subscribeToCart - Setting up listener');
  return onValue(cartRef, (snapshot) => {
    console.log('subscribeToCart - Snapshot received');
    console.log('subscribeToCart - Snapshot exists:', snapshot.exists());
    if (snapshot.exists()) {
      const cartObj = snapshot.val();
      console.log('subscribeToCart - Cart object from Firebase:', cartObj);
      const cartArray = Object.values(cartObj);
      console.log('subscribeToCart - Cart array:', cartArray);
      callback(cartArray);
    } else {
      console.log('subscribeToCart - No cart data in Firebase');
      callback([]);
    }
  }, (error) => {
    console.error('subscribeToCart - Error:', error);
  });
};

// Order Operations
export const createOrderInFirebase = async (order: Omit<Order, 'id'>) => {
  const ordersRef = ref(database, 'orders');
  const newOrderRef = push(ordersRef);
  const orderWithId = {
    ...order,
    id: newOrderRef.key,
    timestamp: Date.now(),
    orderDate: new Date().toISOString()
  };
  await set(newOrderRef, orderWithId);
  return orderWithId;
};

export const getOrdersFromFirebase = async () => {
  const ordersRef = ref(database, 'orders');
  const snapshot = await get(ordersRef);
  if (snapshot.exists()) {
    const ordersObj = snapshot.val();
    return Object.values(ordersObj);
  }
  return [];
};

export const subscribeToOrders = (callback: (orders: any[]) => void) => {
  const ordersRef = ref(database, 'orders');
  return onValue(ordersRef, (snapshot) => {
    if (snapshot.exists()) {
      const ordersObj = snapshot.val();
      callback(Object.values(ordersObj));
    } else {
      callback([]);
    }
  });
};

export const getOrderById = async (orderId: string) => {
  const orderRef = ref(database, `orders/${orderId}`);
  const snapshot = await get(orderRef);
  if (snapshot.exists()) {
    return snapshot.val();
  }
  return null;
};
