import React from 'react';
import HeroSlider from '../components/home/HeroSlider';
import OfferBanner from '../components/home/OfferBanner';
import FeaturedSection from '../components/home/FeaturedSection';
import CategorySection from '../components/home/CategorySection';
import SeasonalSection from '../components/home/SeasonalSection';
import ReviewSlider from '../components/ReviewSlider';
import SareeScoreCard from '../components/home/SareeScoreCard';
import ScrollFadeIn from '../components/home/ScrollFadeIn';
import BrandMarquee from '../components/home/BrandMarquee';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-amber-50">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Offer Banner */}
      <OfferBanner />

      {/* About Section - Modernized */}
      <ScrollFadeIn>
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-amber-400 rounded-2xl blur-xl opacity-25 group-hover:opacity-40 transition-all duration-300"></div>
              <img 
                src="/src/assets/images/img4.jpg" 
                alt="About Us" 
                className="relative w-full h-96 object-cover rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-300"
              />
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-white text-sm font-semibold rounded-full">
                  Since 1990
                </span>
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent leading-tight">
                  Crafting Elegance Through Generations
                </h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our sarees are woven with love, tradition, and a deep understanding of Indian heritage. 
                Every piece tells a story of craftsmanship passed down through generations, bringing you 
                the finest quality and authentic designs.
              </p>
              <div className="flex items-center space-x-8 py-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-rose-600">35+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">10K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-rose-600">500+</div>
                  <div className="text-sm text-gray-600">Unique Designs</div>
                </div>
              </div>
              <button className="group relative inline-flex items-center px-8 py-3 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105">
                <span className="relative z-10">Learn Our Story</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </section>
      </ScrollFadeIn>

      {/* Categories */}
      <CategorySection />

      {/* Featured Products */}
      <FeaturedSection />

      {/* Seasonal Products */}
      <SeasonalSection />

      {/* Score Card */}
      <SareeScoreCard />

      {/* Why Choose Us Section */}
      <ScrollFadeIn>
        <section className="py-20 px-4 bg-gradient-to-r from-rose-100 to-amber-100">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
                Why Choose Our Sarees?
              </h2>
              <p className="text-xl text-gray-700 max-w-2xl mx-auto">
                Every saree is a blend of heritage and craftsmanship, designed to make you shine on every occasion.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: "✨", title: "Premium Quality", desc: "Hand-picked fabrics and materials" },
                { icon: "🎨", title: "Unique Designs", desc: "Exclusive patterns you won't find elsewhere" },
                { icon: "🚚", title: "Fast Delivery", desc: "Quick and secure shipping nationwide" }
              ].map((feature, idx) => (
                <div key={idx} className="group p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollFadeIn>

      {/* Reviews */}
      <ReviewSlider />

      {/* Brand Marquee */}
      <BrandMarquee />
    </div>
  );
}
