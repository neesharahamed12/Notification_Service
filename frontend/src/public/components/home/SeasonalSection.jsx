import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const featuredSarees = [
  {
    id: 1,
    name: 'Elegant Red Silk Saree',
    price: 3499,
    image: '/src/assets/images/img1.jpeg',
    link: '/products/1',
  },
  {
    id: 2,
    name: 'Royal Blue Banarasi',
    price: 3999,
    image: '/src/assets/images/img2.jpeg',
    link: '/products/2',
  },
  {
    id: 3,
    name: 'Pastel Floral Cotton',
    price: 2599,
    image: '/src/assets/images/img3.jpeg',
    link: '/products/3',
  },
  {
    id: 4,
    name: 'Black Georgette Saree',
    price: 3199,
    image: '/src/assets/images/img4.jpg',
    link: '/products/4',
  },
  {
    id: 5,
    name: 'Black Georgette Saree',
    price: 3199,
    image: '/src/assets/images/img4.jpg',
    link: '/products/4',
  },
  {
    id: 6,
    name: 'Black Georgette Saree',
    price: 3199,
    image: '/src/assets/images/img4.jpg',
    link: '/products/4',
  },
];

export default function SeasonalSection() {
  return (
    <section className="py-16 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-8">Seasonal Sarees</h2>

      <div className="max-w-6xl mx-auto px-4">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          // pagination={{ clickable: true }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {featuredSarees.map((saree) => (
            <SwiperSlide key={saree.id}>
              <div className="bg-white rounded-lg shadow hover:shadow-md transition">
                <img
                  src={saree.image}
                  alt={saree.name}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{saree.name}</h3>
                  <p className="text-gray-600 mt-1">₹{saree.price.toLocaleString()}</p>
                  <a
                    href={saree.link}
                    className="inline-block mt-3 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded"
                  >
                    View Details
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
