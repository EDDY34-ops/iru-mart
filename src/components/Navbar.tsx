import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Search, Phone, Mail, User, LogIn, Heart, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

interface NavbarProps {
  onNavigate: (page: string, productId?: string) => void;
  currentPage: string;
  onCartOpen: () => void;
  setSearchTerm?: (term: string) => void;
}

export default function Navbar({ onNavigate, currentPage, onCartOpen, setSearchTerm }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, signOut } = useAuth();
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (accountDropdownOpen && !(event.target as Element).closest('.account-dropdown')) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [accountDropdownOpen]);

  return (
    <>
      <div className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:0795381733" className="flex items-center gap-1 hover:text-orange-400 transition">
              <Phone size={14} />
              <span>0795 381 733</span>
            </a>
            <a href="mailto:info@irumart.rw" className="hidden md:flex items-center gap-1 hover:text-orange-400 transition">
              <Mail size={14} />
              <span>info@irumart.rw</span>
            </a>
          </div>
          <div className="text-sm">
            Gahanga, Kicukiro, Kigali, Rwanda
          </div>
        </div>
      </div>

      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <img src="/Iru mart.jpg" alt="IRU Mart" className="h-14 w-auto" />
              <div className="hidden sm:block">
                <div className="text-blue-900 font-bold text-2xl">IRU Mart</div>
                <div className="text-orange-600 text-xs">Smart Shopping</div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const input = form.elements.namedItem('search') as HTMLInputElement;
                  const searchTerm = input.value.trim();
                  if (searchTerm && setSearchTerm) {
                    setSearchTerm(searchTerm);
                    onNavigate('products');
                  }
                }}
                className="relative"
              >
                <input
                  type="text"
                  name="search"
                  placeholder="Search products..."
                  className="border border-gray-300 rounded-md py-1 px-3 w-64 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1 text-gray-600 hover:text-orange-600"
                >
                  <Search size={18} />
                </button>
              </form>
              <button
                onClick={() => onNavigate('home')}
                className={`text-base font-medium transition ${
                  currentPage === 'home'
                    ? 'text-orange-600'
                    : 'text-gray-700 hover:text-orange-600'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('products')}
                className={`text-base font-medium transition ${
                  currentPage === 'products'
                    ? 'text-orange-600'
                    : 'text-gray-700 hover:text-orange-600'
                }`}
              >
                All Products
              </button>
              <button
                onClick={() => onNavigate('about')}
                className={`text-base font-medium transition ${
                  currentPage === 'about'
                    ? 'text-orange-600'
                    : 'text-gray-700 hover:text-orange-600'
                }`}
              >
                About Us
              </button>
            </div>

            <div className="flex items-center gap-4">
              {user ? (
                <div className="relative hidden md:block account-dropdown">
                  <button
                    onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-orange-600 transition"
                  >
                    <User size={20} />
                    <span className="font-medium">{user.user_metadata?.full_name || 'Account'}</span>
                    <ChevronDown size={16} className={`transition-transform ${accountDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {accountDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                      <button
                        onClick={() => {
                          onNavigate('dashboard');
                          setAccountDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={() => {
                          onNavigate('wishlist');
                          setAccountDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        My Wishlist
                      </button>
                      <button
                        onClick={async () => {
                          await signOut();
                          setAccountDropdownOpen(false);
                          onNavigate('home');
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => onNavigate('login')}
                  className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-orange-600 transition"
                >
                  <LogIn size={20} />
                  <span className="font-medium">Sign In</span>
                </button>
              )}

              <button
                onClick={() => onNavigate('wishlist')}
                className="relative p-2 text-gray-700 hover:text-orange-600 transition"
              >
                <Heart size={24} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={onCartOpen}
                className="relative p-2 text-gray-700 hover:text-orange-600 transition"
              >
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-700"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-3">
              <button
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md ${
                  currentPage === 'home'
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => {
                  onNavigate('products');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md ${
                  currentPage === 'products'
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                All Products
              </button>
              <button
                onClick={() => {
                  onNavigate('about');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md ${
                  currentPage === 'about'
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => {
                  onNavigate('wishlist');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md ${
                  currentPage === 'wishlist'
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                My Wishlist ({wishlistCount})
              </button>
              {user ? (
                <button
                  onClick={() => {
                    onNavigate('dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    currentPage === 'dashboard'
                      ? 'bg-orange-50 text-orange-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Dashboard
                </button>
              ) : (
                <button
                  onClick={() => {
                    onNavigate('login');
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    currentPage === 'login'
                      ? 'bg-orange-50 text-orange-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
