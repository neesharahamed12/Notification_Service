import { FaTwitter, FaFacebookF, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                  Ansari Handloom
                </h2>
                <p className="text-sm text-gray-400">Premium Sarees</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Crafting elegant sarees with traditional artistry since 1990. 
              Every thread tells a story of heritage, quality, and timeless beauty.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: FaFacebookF, color: "hover:text-blue-400" },
                { icon: FaInstagram, color: "hover:text-pink-400" },
                { icon: FaTwitter, color: "hover:text-blue-400" },
                { icon: FaWhatsapp, color: "hover:text-green-400" }
              ].map(({ icon: Icon, color }, idx) => (
                <a
                  key={idx}
                  href="#"
                  className={`w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-all duration-300 ${color} hover:scale-110`}
                  aria-label="Social media link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Shop All Sarees", path: "/shop" },
                { name: "Silk Collection", path: "/silk" },
                { name: "Cotton Collection", path: "/cotton" },
                { name: "About Us", path: "/about" },
                { name: "Size Guide", path: "/size-guide" }
              ].map(({ name, path }) => (
                <li key={name}>
                  <Link 
                    to={path} 
                    className="text-gray-300 hover:text-rose-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-gradient-to-r from-rose-400 to-amber-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Customer Care</h3>
            <ul className="space-y-3">
              {[
                "Track Your Order",
                "Return Policy",
                "Size Exchange",
                "Care Instructions",
                "Bulk Orders",
                "FAQ"
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-300 hover:text-rose-400 transition-colors duration-300 flex items-center group">
                    <span className="w-2 h-2 bg-gradient-to-r from-rose-400 to-amber-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-rose-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">
                    123 Silk Market Street,<br />
                    Handloom District,<br />
                    Mumbai - 400001
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-rose-400 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">+91 98765 43210</p>
                  <p className="text-gray-400 text-xs">Mon-Sat 10AM-8PM</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-rose-400 flex-shrink-0" />
                <p className="text-gray-300 text-sm">hello@ansarihandloom.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="relative border-t border-gray-700 bg-gradient-to-r from-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
              Stay Updated with Our Latest Collections
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Subscribe to our newsletter and be the first to know about new arrivals, 
              exclusive offers, and traditional saree care tips.
            </p>
          </div>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300"
            />
            <button 
              type="submit" 
              className="px-6 py-3 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-gray-700 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} Ansari Handloom. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Crafted with ❤️ for saree lovers worldwide
              </p>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-rose-400 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-rose-400 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-rose-400 transition-colors duration-300">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
