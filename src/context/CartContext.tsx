import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product, getStoredCart, setStoredCart, mockProducts } from '../lib/mockData';

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  loading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  async function loadCart() {
    try {
      // Load cart from localStorage
      const storedCart = getStoredCart();
      setCart(storedCart);
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setLoading(false);
    }
  }

  async function addToCart(product: Product, quantity: number = 1) {
    try {
      const existingItem = cart.find(item => item.product_id === product.id);

      if (existingItem) {
        await updateQuantity(existingItem.id, existingItem.quantity + quantity);
      } else {
        const newItem: CartItem = {
          id: `cart-${Date.now()}-${Math.random()}`,
          user_id: null,
          session_id: null,
          product_id: product.id,
          quantity,
          price_at_addition: product.price,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          product: product
        };

        const updatedCart = [...cart, newItem];
        setCart(updatedCart);
        setStoredCart(updatedCart);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  }

  async function removeFromCart(itemId: string) {
    try {
      const updatedCart = cart.filter(item => item.id !== itemId);
      setCart(updatedCart);
      setStoredCart(updatedCart);
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  }

  async function updateQuantity(itemId: string, quantity: number) {
    try {
      if (quantity <= 0) {
        await removeFromCart(itemId);
        return;
      }

      const updatedCart = cart.map(item =>
        item.id === itemId ? { ...item, quantity, updated_at: new Date().toISOString() } : item
      );
      setCart(updatedCart);
      setStoredCart(updatedCart);
    } catch (error) {
      console.error('Error updating quantity:', error);
      throw error;
    }
  }

  async function clearCart() {
    try {
      setCart([]);
      setStoredCart([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      loading
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
