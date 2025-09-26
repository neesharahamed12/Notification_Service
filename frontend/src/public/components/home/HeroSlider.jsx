import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function HeroSlider() {
  const slides = [
    { 
      img: '/src/assets/images/img4.jpg', 
      title: 'Elegant Silk Collection',
      subtitle: 'Discover Timeless Beauty',
      cta: 'Shop Silk Sarees'
    },
    { 
      img: '/src/assets/images/img5.jpg', 
      title: 'Traditional & Timeless',
      subtitle: 'Heritage in Every Thread',
      cta: 'Explore Collection'
    },
    { 
      img: '/src/assets/images/img4.jpg', 
      title: 'Modern Vibes',
      subtitle: 'Contemporary Elegance',
      cta: 'View New Arrivals'
    },
  ];

  return (
    <div className="relative h-screen overflow-hidden">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        spaceBetween={0}
        slidesPerView={1}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        pagination={{ 
          clickable: true,
          bulletClass: 'swiper-pagination-bullet-custom',
          bulletActiveClass: 'swiper-pagination-bullet-active-custom',
        }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative w-full h-full">
              <img
                src={slide.img}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-4 w-full">
                  <div className="max-w-2xl space-y-8 text-white">
                    <div className="space-y-4 animate-fade-in-up">
                      <span className="inline-block px-4 py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-sm font-semibold rounded-full">
                        Premium Collection
                      </span>
                      <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-xl md:text-2xl font-light opacity-90">
                        {slide.subtitle}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button className="group px-8 py-4 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold rounded-full hover:shadow-2xl transition-all duration-300 hover:scale-105">
                        <span className="flex items-center justify-center">
                          {slide.cta}
                          <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </span>
                      </button>
                      <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300">
                        View Catalog
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation */}
      <button className="swiper-button-prev-custom absolute left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button className="swiper-button-next-custom absolute right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Custom Pagination */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, idx) => (
          <div key={idx} className="swiper-pagination-bullet-custom w-3 h-3 bg-white/50 rounded-full cursor-pointer hover:bg-white transition-all duration-300"></div>
        ))}
      </div>
    </div>
  );
}
