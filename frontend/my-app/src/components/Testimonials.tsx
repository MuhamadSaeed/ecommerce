'use client';

import React from 'react';

// swiper 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// swiper css
import 'swiper/css';
import 'swiper/css/navigation';

// testimonals data
import {testimonials} from "@/data/testimonailsData"

export default function TestimonialsSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">What Our Customers Say</h2>
        <Swiper
          slidesPerView={3}
          spaceBetween={20}
          loop
          navigation
          modules={[Navigation]}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-white shadow rounded-lg p-6 h-full">
                <h5 className="text-xl font-semibold text-center mb-4 text-gray-800">{item.name}</h5>
                <p className="text-gray-600 text-center">{item.opin}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
