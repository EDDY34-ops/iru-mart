import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Product } from '../types/product';
import { formatCurrency } from '../lib/cart';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onNavigate?: (page: string, productId?: string) => void;
}

export default function ProductCard({ product, onNavigate }: ProductCardProps) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { user } = useAuth();
  const [adding, setAdding] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setAdding(true);
    try {
      await addToCart(product);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setAdding(false);
    }
  };

  const handleWishlistToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;

    setWishlistLoading(true);
    try {
      if (isInWishlist(product.id)) {
        await removeFromWishlist(product.id);
      } else {
        await addToWishlist(product);
      }
    } catch (error) {
      console.error('Failed to update wishlist:', error);
    } finally {
      setWishlistLoading(false);
    }
  };

  const handleProductClick = () => {
    if (onNavigate) {
      onNavigate('product', product.id);
    }
  };

  const imageUrl = product.images && product.images.length > 0
    ? product.images[0]
    : 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg';

  const inWishlist = isInWishlist(product.id);

  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
      onClick={handleProductClick}
    >
      <div className="relative overflow-hidden aspect-square">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {product.is_featured && (
          <span className="absolute top-2 left-2 bg-orange-600 text-white text-xs font-semibold px-2 py-1 rounded">
            Featured
          </span>
        )}
        {product.stock_quantity < 10 && product.stock_quantity > 0 && (
          <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
            Low Stock
          </span>
        )}
        {product.stock_quantity === 0 && (
          <span className="absolute top-2 right-2 bg-gray-600 text-white text-xs font-semibold px-2 py-1 rounded">
            Out of Stock
          </span>
        )}
        {user && (
          <button
            onClick={handleWishlistToggle}
            disabled={wishlistLoading}
            className={`absolute top-2 right-2 p-2 rounded-full shadow-md transition-all ${
              inWishlist
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-white text-gray-600 hover:text-red-500'
            }`}
          >
            <Heart
              size={16}
              className={inWishlist ? 'fill-current' : ''}
            />
          </button>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2 h-10">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
            />
          ))}
          <span className="text-xs text-gray-600 ml-1">({product.review_count})</span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-lg font-bold text-blue-900">
              {formatCurrency(product.price, product.currency)}
            </div>
            {product.purchase_price && product.purchase_price < product.price && (
              <div className="text-xs text-gray-500 line-through">
                {formatCurrency(product.purchase_price, product.currency)}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={product.stock_quantity === 0 || adding}
          className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ShoppingCart size={18} />
          <span>{adding ? 'Adding...' : 'Add to Cart'}</span>
        </button>
      </div>
    </div>
  );
}
