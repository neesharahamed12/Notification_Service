import React from 'react';
import { Award, Users, Heart, Truck, Shield, Star } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Award, value: "145+", label: "Years of Legacy", color: "text-amber-500" },
    { icon: Users, value: "50K+", label: "Happy Customers", color: "text-rose-500" },
    { icon: Heart, value: "1000+", label: "Unique Designs", color: "text-purple-500" },
    { icon: Star, value: "4.9", label: "Average Rating", color: "text-green-500" }
  ];

  const values = [
    {
      icon: Award,
      title: "Heritage Craftsmanship",
      description: "Over 145 years of traditional weaving expertise passed down through generations."
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Every saree undergoes strict quality checks to ensure premium standards."
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Your satisfaction is our priority with personalized service and care."
    },
    {
      icon: Truck,
      title: "Nationwide Delivery",
      description: "Safe and secure delivery across India with careful packaging."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-amber-50 mt-18">
      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-600/10 to-amber-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-white text-sm font-semibold rounded-full mb-4">
              Since 1880
            </span>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-6">
              About Ansari Handloom
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              A heritage brand rooted in tradition and excellence, weaving stories of elegance 
              and craftsmanship for over a century.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <stat.icon className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
                  <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Our Heritage Story
                </h2>
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    <strong>Ansari Handloom</strong> is a heritage brand rooted in tradition and excellence. 
                    Since <strong>1880</strong>, our family has been dedicated to the art of handloom weaving, 
                    crafting some of the finest <strong>pure silk, cotton, Chanderi, Maheshwari, and Banarasi 
                    sarees and suits</strong>.
                  </p>
                  <p>
                    We also specialize in dupatta and premium dress materials, each piece woven with care 
                    and perfection. Our products reflect the legacy of generations — a legacy that began 
                    with our ancestor in Banaras (UP), where our own manufacturing unit still operates today.
                  </p>
                  <p>
                    <strong>Ansari</strong>, the proud owner of Ansari Handloom, continues this legacy 
                    with the same dedication and love for weaving that our family has carried for more 
                    than a century.
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/shop"
                  className="group px-8 py-4 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105 text-center"
                >
                  <span className="flex items-center justify-center">
                    Explore Our Collection
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </a>
                <a
                  href="/contact"
                  className="px-8 py-4 border-2 border-rose-200 text-rose-600 font-semibold rounded-full hover:bg-rose-50 transition-all duration-300 text-center"
                >
                  Visit Our Store
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-amber-400 rounded-2xl blur-xl opacity-25"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-8">
                <img 
                  src="/src/assets/images/img4.jpg" 
                  alt="Traditional weaving process" 
                  className="w-full h-64 object-cover rounded-xl mb-6"
                />
                <blockquote className="text-gray-700 italic text-lg leading-relaxed">
                  "Every saree tells a story — a story of culture, passion, and handwoven beauty 
                  that connects us to our rich heritage."
                </blockquote>
                <div className="mt-4 flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold">
                    A
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-800">Ansari</div>
                    <div className="text-sm text-gray-600">Owner & Master Craftsman</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20 bg-gradient-to-r from-rose-100 to-amber-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              The principles that guide our craftsmanship and customer relationships
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="group">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center h-full">
                  <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Location Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 lg:p-12">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Visit Our Store</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">Store Address</p>
                      <p className="text-gray-600">
                        Bagmuliya, near Mount Carmel School,<br />
                        Bhopal, Madhya Pradesh, India
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-6 h-6 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">Store Hours</p>
                      <p className="text-gray-600">Mon-Sat: 10AM-8PM, Sun: 11AM-6PM</p>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Walk into our shop to experience the richness of fabrics and the elegance 
                  of timeless craftsmanship. Our knowledgeable staff will help you find the 
                  perfect piece for any occasion.
                </p>
                <button className="px-6 py-3 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105">
                  Get Directions
                </button>
              </div>
              <div className="h-64 lg:h-auto">
                <iframe
                  title="Store Location"
                  className="w-full h-full"
                  frameBorder="0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.3186954584826!2d77.47011467947621!3d23.19505351179458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c43d8a0fe869b%3A0x4e42c9734d7910a7!2sANSARI%20HANDLOOM!5e0!3m2!1sen!2sin!4v1747593587921!5m2!1sen!2sin"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
