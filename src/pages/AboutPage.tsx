import {
  Mic, Video, Users, MessageCircle, RotateCw, Store, Cuboid, Leaf,
  TrendingDown, Wallet, Headphones, MapPin, Shield, Smartphone, Gift,
  Globe, BookOpen, Zap, Award
} from 'lucide-react';

export default function AboutPage() {
  const innovations = [
    {
      icon: Zap,
      title: 'Smart Personalized Recommendations',
      description: 'AI-driven product suggestions based on browsing history, past purchases, and trending items.'
    },
    {
      icon: Mic,
      title: 'Voice Shopping Assistant',
      description: 'Add items to your cart or search products using voice commands via website or mobile app.'
    },
    {
      icon: Video,
      title: 'Live Shopping Events & Flash Sales',
      description: 'Host live video sessions showcasing new products with real-time chat and special discounts.'
    },
    {
      icon: Users,
      title: 'Community & Product Reviews',
      description: 'Ask questions, share experiences, and interact with other shoppers to build trust.'
    },
    {
      icon: RotateCw,
      title: 'Subscription & Auto-Replenishment',
      description: 'Automatically replenish frequently bought items at set intervals for convenience.'
    },
    {
      icon: Store,
      title: 'Multi-Vendor Marketplace',
      description: 'Platform for verified local sellers creating diverse choices and competitive prices.'
    },
    {
      icon: Cuboid,
      title: 'Augmented Reality Previews',
      description: 'Visualize products in your home environment through AR before buying.'
    },
    {
      icon: Leaf,
      title: 'Sustainability & Eco-Friendly Filter',
      description: 'Highlight eco-friendly products with filters for sustainable shopping.'
    },
    {
      icon: TrendingDown,
      title: 'Instant Price Comparison',
      description: 'Real-time price comparisons with other platforms proving competitive pricing.'
    },
    {
      icon: Wallet,
      title: 'Secure Wallet & IRU Mart Points',
      description: 'In-app wallet for faster checkout with loyalty points redeemable for discounts.'
    },
    {
      icon: Headphones,
      title: '24/7 Customer Support',
      description: 'Smart chatbot for instant answers with seamless handoff to human agents.'
    },
    {
      icon: MapPin,
      title: 'Contactless Delivery & Real-Time Tracking',
      description: 'Safe contactless delivery with real-time order tracking on a map.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About IRU Mart</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Your Ultimate Online Store Experience
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="mb-4">
              Owned and operated by <strong>IRU BUSINESS GROUP Ltd</strong>, IRU Mart is Rwanda's premier online supermarket,
              bringing convenience, variety, and quality right to your fingertips. From everyday household essentials and
              fresh groceries to textiles, electronics, and more, IRU Mart offers an extensive range of products to meet
              all your shopping needs under one virtual roof.
            </p>
            <p className="mb-4">
              Our mission is simple: <strong>To make your shopping fast, reliable, and affordable.</strong> With an easy-to-use
              website, secure payment options, and swift delivery services, IRU Mart empowers you to shop anytime, anywhere,
              without the hassle of traditional stores.
            </p>
            <p>
              Whether you're restocking your pantry, upgrading your home appliances, or refreshing your wardrobe, IRU Mart
              guarantees competitive prices, authentic products, and unmatched customer support.
            </p>
          </div>
          <div className="mt-8 p-6 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border-l-4 border-orange-600">
            <p className="text-xl font-semibold text-gray-900">
              Shop smart. Shop easily. Shop IRU Mart.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Innovative Features
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Experience the future of online shopping with cutting-edge technology and customer-first innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {innovations.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="bg-gradient-to-br from-orange-100 to-orange-50 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-orange-600" size={28} />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="text-blue-600" size={32} />
            </div>
            <h3 className="font-bold text-2xl text-gray-900 mb-2">Quality Assured</h3>
            <p className="text-gray-600">
              100% authentic products from trusted brands and verified sellers
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-green-600" size={32} />
            </div>
            <h3 className="font-bold text-2xl text-gray-900 mb-2">Secure Shopping</h3>
            <p className="text-gray-600">
              Advanced security measures to protect your data and transactions
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="text-orange-600" size={32} />
            </div>
            <h3 className="font-bold text-2xl text-gray-900 mb-2">Rewards Program</h3>
            <p className="text-gray-600">
              Earn points on every purchase and redeem for exclusive discounts
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg shadow-xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience the Future?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust IRU Mart for their shopping needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-all shadow-lg">
              Start Shopping
            </button>
            <button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-3 rounded-lg transition-all border border-white/30">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
