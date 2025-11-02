import { useEffect, useState } from 'react';
import { ShoppingBag, Truck, Shield, Headphones, Star, TrendingUp, Percent, Clock } from 'lucide-react';
import { Product, Category, mockProducts, mockCategories } from '../lib/mockData';
import ProductCard from '../components/ProductCard';

interface HomePageProps {
  onNavigate: (page: string, productId?: string) => void;
  setSearchTerm: (term: string) => void;
}

export default function HomePage({ onNavigate, setSearchTerm }: HomePageProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [promotions, setPromotions] = useState<Product[]>([]);
  const [latestProducts, setLatestProducts] = useState<Product[]>([]);
  const [topRatedProducts, setTopRatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Filter mock data
      const featured = mockProducts.filter(p => p.is_featured && p.is_active).slice(0, 8);
      const cats = mockCategories.filter(c => c.is_active && !c.parent_id).slice(0, 8);
      const promos = mockProducts.filter(p => p.is_active && p.purchase_price && p.purchase_price < p.price).slice(0, 8);
      const latest = [...mockProducts].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 8);
      const topRated = [...mockProducts].sort((a, b) => b.rating - a.rating).slice(0, 8);

      setFeaturedProducts(featured);
      setCategories(cats);
      setPromotions(promos);
      setLatestProducts(latest);
      setTopRatedProducts(topRated);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Your Ultimate Online Store Experience
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                From everyday essentials to premium products - Everything you need, delivered to your door.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('products')}
                  className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all shadow-lg hover:shadow-xl"
                >
                  Shop Now
                </button>
                <button
                  onClick={() => onNavigate('about')}
                  className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all border border-white/30"
                >
                  Learn More
                </button>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="/hero image/Commerce.jpeg"
                alt="IRU Mart Hero"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-orange-600" size={32} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Same-day delivery available</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-blue-600" size={32} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Secure Payment</h3>
              <p className="text-sm text-gray-600">Multiple payment options</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-green-600" size={32} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Quality Products</h3>
              <p className="text-sm text-gray-600">100% authentic items</p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="text-red-600" size={32} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-600">Always here to help</p>
            </div>
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Shop by Category
              </h2>
              <p className="text-gray-600 text-lg">
                Explore our wide range of products across multiple categories
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => onNavigate('products')}
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow group"
                >
                  <div className="bg-gradient-to-br from-orange-100 to-orange-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform overflow-hidden">
                    <img
                      src={category.image_url || 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg'}
                      alt={category.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-center">
                    {category.name}
                  </h3>
                </button>
              ))}
            </div>
            <div className="text-center mt-8">
              <button
                onClick={() => onNavigate('products')}
                className="text-orange-600 hover:text-orange-700 font-semibold text-lg"
              >
                View All Categories →
              </button>
            </div>
          </div>
        </section>
      )}

      {featuredProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="text-orange-600" size={32} />
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Featured Products
                  </h2>
                </div>
                <p className="text-gray-600 text-lg">
                  Handpicked items just for you
                </p>
              </div>
              <button
                onClick={() => onNavigate('products')}
                className="hidden md:block text-orange-600 hover:text-orange-700 font-semibold"
              >
                View All →
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
              ))}
            </div>
            <div className="text-center mt-8 md:hidden">
              <button
                onClick={() => onNavigate('products')}
                className="text-orange-600 hover:text-orange-700 font-semibold"
              >
                View All Products →
              </button>
            </div>
          </div>
        </section>
      )}

      {promotions.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Percent className="text-orange-600" size={32} />
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Featured Promotions
                  </h2>
                </div>
                <p className="text-gray-600 text-lg">
                  Exclusive deals and discounts
                </p>
              </div>
              <button
                onClick={() => onNavigate('products')}
                className="hidden md:block text-orange-600 hover:text-orange-700 font-semibold"
              >
                View All →
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {promotions.map((product) => (
                <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
              ))}
            </div>
            <div className="text-center mt-8 md:hidden">
              <button
                onClick={() => onNavigate('products')}
                className="text-orange-600 hover:text-orange-700 font-semibold"
              >
                View All Products →
              </button>
            </div>
          </div>
        </section>
      )}

      {latestProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="text-orange-600" size={32} />
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Latest Products
                  </h2>
                </div>
                <p className="text-gray-600 text-lg">
                  New arrivals fresh from the store
                </p>
              </div>
              <button
                onClick={() => onNavigate('products')}
                className="hidden md:block text-orange-600 hover:text-orange-700 font-semibold"
              >
                View All →
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {latestProducts.map((product) => (
                <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
              ))}
            </div>
            <div className="text-center mt-8 md:hidden">
              <button
                onClick={() => onNavigate('products')}
                className="text-orange-600 hover:text-orange-700 font-semibold"
              >
                View All Products →
              </button>
            </div>
          </div>
        </section>
      )}

      {topRatedProducts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="text-orange-600" size={32} />
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Top Rated Products
                  </h2>
                </div>
                <p className="text-gray-600 text-lg">
                  Customer favorites with highest ratings
                </p>
              </div>
              <button
                onClick={() => onNavigate('products')}
                className="hidden md:block text-orange-600 hover:text-orange-700 font-semibold"
              >
                View All →
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {topRatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
              ))}
            </div>
            <div className="text-center mt-8 md:hidden">
              <button
                onClick={() => onNavigate('products')}
                className="text-orange-600 hover:text-orange-700 font-semibold"
              >
                View All Products →
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of satisfied customers shopping smart with IRU Mart
          </p>
          <button
            onClick={() => onNavigate('products')}
            className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all shadow-lg hover:shadow-xl"
          >
            Browse All Products
          </button>
        </div>
      </section>
    </div>
  );
}
