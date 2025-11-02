import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { WishlistItem, Product, getStoredWishlist, setStoredWishlist, mockProducts } from '../lib/mockData';
import { useAuth } from './AuthContext';

interface WishlistContextType {
  wishlist: WishlistItem[];
  wishlistCount: number;
  addToWishlist: (product: Product) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  loading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadWishlist();
    } else {
      setWishlist([]);
      setLoading(false);
    }
  }, [user]);

  async function loadWishlist() {
    if (!user) return;

    try {
      // Load wishlist from localStorage
      const storedWishlist = getStoredWishlist();
      setWishlist(storedWishlist);
    } catch (error) {
      console.error('Error loading wishlist:', error);
    } finally {
      setLoading(false);
    }
  }

  async function addToWishlist(product: Product) {
    if (!user) {
      throw new Error('Please sign in to add items to your wishlist');
    }

    try {
      const newItem: WishlistItem = {
        id: `wishlist-${Date.now()}-${Math.random()}`,
        user_id: user.id,
        product_id: product.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        product: product
      };

      const updatedWishlist = [...wishlist, newItem];
      setWishlist(updatedWishlist);
      setStoredWishlist(updatedWishlist);
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      throw error;
    }
  }

  async function removeFromWishlist(productId: string) {
    if (!user) return;

    try {
      const updatedWishlist = wishlist.filter(item => item.product_id !== productId);
      setWishlist(updatedWishlist);
      setStoredWishlist(updatedWishlist);
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      throw error;
    }
  }

  function isInWishlist(productId: string) {
    return wishlist.some(item => item.product_id === productId);
  }

  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider value={{
      wishlist,
      wishlistCount,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      loading
    }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
