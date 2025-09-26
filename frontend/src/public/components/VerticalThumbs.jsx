import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from 'swiper/modules';
import "swiper/css";
import "swiper/css/navigation";

export default function VerticalThumbs({ product, selectedImage, setSelectedImage }) {
  const swiperRef = useRef(null);

  return (
    <div className="flex flex-col items-center w-20 h-[600px] hidden md:flex relative">
      {/* Custom Previous Button (top) */}
      <button
        onClick={() => swiperRef.current?.slidePrev()}
        className="mb-2 w-8 h-8 bg-gray-100 hover:bg-gray-400 rounded flex items-center justify-center"
        aria-label="Previous"
      >
        &#9650; {/* up arrow */}
      </button>

      {/* Swiper vertical thumbnails */}
      <Swiper
        direction="vertical"
        slidesPerView={4}
        spaceBetween={10}
        modules={[Navigation]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className="flex-1"
      >
        {product.images.map((img, idx) => (
          <SwiperSlide key={idx}>
            <button
              onClick={() => setSelectedImage(img)}
              className={`border rounded overflow-hidden focus:outline-none w-full ${
                selectedImage === img ? "border-pink-600" : "border-gray-300"
              }`}
              aria-label={`View angle ${idx + 1}`}
            >
              <img
                src={img}
                alt={`${product.name} angle ${idx + 1}`}
                className="w-full h-20 object-cover"
              />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Next Button (bottom) */}
      <button
        onClick={() => swiperRef.current?.slideNext()}
        className="mt-2 w-8 h-8 bg-gray-100 hover:bg-gray-400 rounded flex items-center justify-center"
        aria-label="Next"
      >
        &#9660; {/* down arrow */}
      </button>
    </div>
  );
}
