import { useState, useEffect, useCallback } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import DashboardPage from './pages/DashboardPage';
import GamePage from './pages/GamePage';
import WishlistPage from './pages/WishlistPage';

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedProductId, setSelectedProductId] = useState<string>('');

  const parseHash = useCallback((hash: string) => {
    const cleanHash = hash.replace('#', '');
    if (cleanHash.includes('type=recovery')) {
      return { page: 'reset-password', productId: '' };
    }
    const parts = cleanHash.split('/');
    const page = parts[0] || 'home';
    const productId = parts[1] || '';
    return { page, productId };
  }, []);

  const updateFromHash = useCallback(() => {
    const { page, productId } = parseHash(window.location.hash);
    setCurrentPage(page);
    setSelectedProductId(productId);
  }, [parseHash]);

  useEffect(() => {
    updateFromHash();
    window.addEventListener('hashchange', updateFromHash);
    return () => window.removeEventListener('hashchange', updateFromHash);
  }, [updateFromHash]);

  const handleNavigate = useCallback((page: string, productId?: string) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
      window.location.hash = `${page}/${productId}`;
    } else {
      window.location.hash = page;
    }
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} setSearchTerm={setSearchTerm} />;
      case 'products':
        return <ProductsPage initialSearchTerm={searchTerm} onNavigate={handleNavigate} />;
      case 'product':
        return <ProductDetailPage productId={selectedProductId} onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'signup':
        return <SignupPage onNavigate={handleNavigate} />;
      case 'reset-password':
        return <ResetPasswordPage onNavigate={handleNavigate} />;
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} />;
      case 'game':
        return <GamePage />;
      case 'wishlist':
        return <WishlistPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} setSearchTerm={setSearchTerm} />;
    }
  };

  const showNavbar = !['login', 'signup', 'reset-password'].includes(currentPage);

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <div className="min-h-screen bg-gray-50 flex flex-col">
            {showNavbar && (
              <Navbar
                onNavigate={handleNavigate}
                currentPage={currentPage}
                onCartOpen={() => setCartOpen(true)}
                setSearchTerm={setSearchTerm}
              />
            )}
            <main className="flex-1">
              {renderPage()}
            </main>
            {showNavbar && <Footer />}
            <CartSidebar
              isOpen={cartOpen}
              onClose={() => setCartOpen(false)}
              onCheckout={() => handleNavigate('checkout')}
            />
          </div>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
