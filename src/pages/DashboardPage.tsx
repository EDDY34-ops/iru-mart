import { useState, useEffect } from 'react';
import { User, Mail, Edit, Save, X, Package, Heart, TrendingUp, Clock, DollarSign, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Order, Product, WishlistItem, mockOrders, mockProducts, getStoredUser, setStoredUser } from '../lib/mockData';
import ProductCard from '../components/ProductCard';

interface DashboardPageProps {
  onNavigate: (page: string, productId?: string) => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { user, signOut } = useAuth();
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [totalSpent, setTotalSpent] = useState(0);
  const [averageOrder, setAverageOrder] = useState(0);

  useEffect(() => {
    if (user) {
      loadRecentOrders();
      loadWishlist();
    }
  }, [user]);

  useEffect(() => {
    if (wishlistItems.length > 0) {
      loadWishlistProducts();
    }
  }, [wishlistItems]);

  const loadRecentOrders = async () => {
    if (!user) return;
    setOrdersLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Filter mock orders by user email
      const userOrders = mockOrders.filter(order => order.customer_email === user.email);
      const sortedOrders = userOrders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      setRecentOrders(sortedOrders.slice(0, 5));

      const total = sortedOrders.reduce((sum, order) => sum + order.total, 0);
      setTotalSpent(total);
      const avg = sortedOrders.length > 0 ? total / sortedOrders.length : 0;
      setAverageOrder(avg);
    } catch (err: any) {
      setError(err.message || 'Failed to load orders.');
    } finally {
      setOrdersLoading(false);
    }
  };

  const loadWishlist = async () => {
    if (!user) return;
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      // Filter mock wishlist items by user ID
      const userWishlist = mockOrders.filter(order => order.customer_email === user.email).flatMap(order =>
        order.items.map(item => ({
          id: `wishlist-${item.product_id}`,
          user_id: user.id,
          product_id: item.product_id,
          created_at: order.created_at,
          updated_at: order.created_at,
          product: mockProducts.find(p => p.id === item.product_id)
        }))
      );
      setWishlistItems(userWishlist);
    } catch (err: any) {
      console.error('Failed to load wishlist:', err);
    }
  };

  const loadWishlistProducts = async () => {
    if (wishlistItems.length === 0) return;
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      const products = wishlistItems
        .map(item => item.product)
        .filter(product => product && product.is_active);
      setWishlistProducts(products as Product[]);
    } catch (err: any) {
      console.error('Failed to load wishlist products:', err);
    }
  };

  const handleUpdateProfile = async () => {
    if (!user) return;
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Update user in localStorage
      const updatedUser = { ...user, full_name: fullName };
      setStoredUser(updatedUser);

      setSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (err: any) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      onNavigate('home');
    } catch (err) {
      console.error('Error signing out:', err);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please sign in to view your dashboard</h2>
          <button
            onClick={() => onNavigate('login')}
            className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Profile Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="text-orange-600" size={40} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          </div>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg text-sm">
              {success}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="flex items-center">
                <Mail className="text-gray-400 mr-2" size={20} />
                <span className="text-gray-900">{user.email}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="flex items-center">
                {isEditing ? (
                  <div className="flex-1 flex items-center space-x-2">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                    <button
                      onClick={handleUpdateProfile}
                      disabled={loading}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                    >
                      {loading ? 'Saving...' : <Save size={20} />}
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-between">
                    <span className="text-gray-900">{fullName || 'Not set'}</span>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-orange-600 hover:text-orange-700"
                    >
                      <Edit size={20} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <Package className="mx-auto text-orange-600 mb-2" size={40} />
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <p className="text-2xl font-bold text-gray-900">{recentOrders.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <Heart className="mx-auto text-orange-600 mb-2" size={40} />
            <h3 className="text-lg font-semibold text-gray-900">Wishlist Items</h3>
            <p className="text-2xl font-bold text-gray-900">{wishlistItems.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <DollarSign className="mx-auto text-orange-600 mb-2" size={40} />
            <h3 className="text-lg font-semibold text-gray-900">Total Spent</h3>
            <p className="text-2xl font-bold text-gray-900">${totalSpent.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <ShoppingCart className="mx-auto text-orange-600 mb-2" size={40} />
            <h3 className="text-lg font-semibold text-gray-900">Average Order</h3>
            <p className="text-2xl font-bold text-gray-900">${averageOrder.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <TrendingUp className="mx-auto text-orange-600 mb-2" size={40} />
            <h3 className="text-lg font-semibold text-gray-900">Account Status</h3>
            <p className="text-2xl font-bold text-green-600">Active</p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Clock className="mr-2" size={24} />
            Recent Orders
          </h2>
          {ordersLoading ? (
            <div className="text-center py-8">Loading orders...</div>
          ) : recentOrders.length > 0 ? (
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="border-b pb-4 last:border-b-0">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-900">Order #{order.order_number}</h3>
                      <p className="text-gray-600">Status: {order.status}</p>
                      <p className="text-gray-600">Total: ${order.total.toFixed(2)}</p>
                    </div>
                    <span className="text-sm text-gray-500">{new Date(order.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">No orders yet. Start shopping!</div>
          )}
        </div>

        {/* Wishlist Section */}
        {wishlistProducts.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Your Wishlist</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        )}

        {/* Sign Out Button */}
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <button
            onClick={handleSignOut}
            className="bg-red-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-red-700 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
