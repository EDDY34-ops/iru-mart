import { Facebook, Instagram, Twitter, Linkedin, Youtube, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-900 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/Iru mart.jpg" alt="IRU Mart" className="h-12 w-auto" />
              <div>
                <div className="font-bold text-xl">IRU Mart</div>
                <div className="text-orange-400 text-xs">Smart Shopping</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Rwanda's premier online supermarket bringing convenience, variety, and quality right to your fingertips.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-400">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Home</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">All Products</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Track Order</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition">Help & Support</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-400">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-orange-400" />
                <span className="text-gray-300">Gahanga, Kicukiro, Kigali, Rwanda</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-orange-400" />
                <span className="text-gray-300">0795 381 733 / 0736 318 111</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-orange-400" />
                <span className="text-gray-300">info@irumart.rw</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-400">Follow Us</h3>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/irubusinessgroup"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-orange-600 p-2 rounded-full transition"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://x.com/IRUBUSINESSES"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-orange-600 p-2 rounded-full transition"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/iru-business-group-571ba3334"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-orange-600 p-2 rounded-full transition"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.youtube.com/@IRUTV-2060"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-orange-600 p-2 rounded-full transition"
              >
                <Youtube size={20} />
              </a>
            </div>
            <div className="mt-6">
              <h4 className="font-semibold mb-2 text-sm">Payment Methods</h4>
              <p className="text-xs text-gray-300">Mobile Money, Credit/Debit Cards, Bank Transfer</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} IRU BUSINESS GROUP Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
