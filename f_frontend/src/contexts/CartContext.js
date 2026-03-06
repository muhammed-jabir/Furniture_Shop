// src/contexts/CartContext.js - UPDATED VERSION
import React, { createContext, useState, useContext, useEffect } from 'react';
import { 
  getCart, 
  addToCartAPI, 
  updateCartItemAPI, 
  removeFromCartAPI, 
  clearCartAPI 
} from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Load cart from API ONLY when user is logged in
  useEffect(() => {
    if (user) {
      fetchCartFromAPI();
    } else {
      // Clear cart when user logs out
      setCartItems([]);
    }
  }, [user]);

  const fetchCartFromAPI = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const response = await getCart();
      
      if (response.data && response.data.items) {
        const apiCartItems = response.data.items.map(item => ({
          id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          image: item.product.image || `/images/product-${(item.product.id % 3) + 1}.png`,
          description: item.product.description || '',
          quantity: item.quantity
        }));
        
        setCartItems(apiCartItems);
      }
    } catch (error) {
      console.error('Failed to fetch cart from API:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, quantity = 1) => {
    // STRICT: Only allow if user is logged in
    if (!user) {
      throw new Error('User must be logged in to add to cart');
    }
    
    try {
      // 1. Call Django API
      await addToCartAPI(product.id, quantity);
      
      // 2. Update local state immediately
      const existingItem = cartItems.find(item => item.id === product.id);
      let newItems;
      
      if (existingItem) {
        newItems = cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [...cartItems, { 
          ...product, 
          quantity,
          image: product.image || `/images/product-${(product.id % 3) + 1}.png`
        }];
      }
      
      setCartItems(newItems);
      
    } catch (error) {
      console.error('Failed to add to cart API:', error);
      throw error; // Re-throw so components can show error
    }
  };

  const removeFromCart = async (productId) => {
    if (!user) return;
    
    try {
      await removeFromCartAPI(productId);
    } catch (error) {
      console.error('Failed to remove from cart API:', error);
    }
    
    // Update local state
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = async (productId, quantity) => {
    if (!user) return;
    
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    try {
      await updateCartItemAPI(productId, quantity);
    } catch (error) {
      console.error('Failed to update quantity in API:', error);
    }
    
    // Update local state
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = async () => {
    if (!user) return;
    
    try {
      await clearCartAPI();
    } catch (error) {
      console.error('Failed to clear cart in API:', error);
    }
    
    // Clear local state
    setCartItems([]);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + (parseFloat(item.price) || 0) * item.quantity,
    0
  );

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalPrice,
      itemCount,
      loading
    }}>
      {children}
    </CartContext.Provider>
  );
};

export { CartContext };