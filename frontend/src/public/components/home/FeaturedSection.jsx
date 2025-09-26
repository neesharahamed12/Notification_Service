export default function FeaturedSection() {
  const featuredSarees = [
    {
      id: 1,
      name: 'Elegant Red Silk Saree',
      price: 3499,
      originalPrice: 4999,
      rating: 4.8,
      reviews: 124,
      image: '/src/assets/images/img1.jpeg',
      badge: 'Best Seller',
      badgeColor: 'bg-rose-500'
    },
    {
      id: 2,
      name: 'Royal Blue Banarasi',
      price: 3999,
      originalPrice: 5499,
      rating: 4.9,
      reviews: 89,
      image: '/src/assets/images/img2.jpeg',
      badge: 'Premium',
      badgeColor: 'bg-amber-500'
    },
    {
      id: 3,
      name: 'Pastel Floral Cotton',
      price: 2599,
      originalPrice: 3299,
      rating: 4.6,
      reviews: 67,
      image: '/src/assets/images/img3.jpeg',
      badge: 'New Arrival',
      badgeColor: 'bg-green-500'
    },
    {
      id: 4,
      name: 'Black Georgette Saree',
      price: 3199,
      originalPrice: 4199,
      rating: 4.7,
      reviews: 156,
      image: '/src/assets/images/img4.jpg',
      badge: 'Limited',
      badgeColor: 'bg-purple-500'
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-rose-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-white text-sm font-semibold rounded-full mb-4">
            Handpicked Collection
          </span>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-4">
            Featured Sarees
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most loved pieces, chosen by customers worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredSarees.map(saree => (
            <div key={saree.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              {/* Badge */}
              <div className={`absolute top-4 left-4 z-10 ${saree.badgeColor} text-white text-xs px-3 py-1 rounded-full font-semibold`}>
                {saree.badge}
              </div>
              
              {/* Wishlist Button */}
              <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <svg className="w-5 h-5 text-gray-600 hover:text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              <div className="relative overflow-hidden">
                <img
                  src={saree.image}
                  alt={saree.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center mb-2">
                  <div className="flex items-center text-amber-400 text-sm">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < Math.floor(saree.rating) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-gray-600">({saree.reviews})</span>
                  </div>
                </div>

                <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2">{saree.name}</h3>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-rose-600">₹{saree.price.toLocaleString()}</span>
                    <span className="text-lg text-gray-400 line-through">₹{saree.originalPrice.toLocaleString()}</span>
                  </div>
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
                    {Math.round(((saree.originalPrice - saree.price) / saree.originalPrice) * 100)}% OFF
                  </span>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-gradient-to-r from-rose-500 to-amber-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                    Add to Cart
                  </button>
                  <button className="px-4 py-3 border-2 border-rose-200 text-rose-600 rounded-xl hover:bg-rose-50 transition-all duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="group px-8 py-4 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105">
            <span className="flex items-center justify-center">
              View All Products
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
