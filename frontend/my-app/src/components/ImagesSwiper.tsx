'use client';

import React from 'react';
import Image, { StaticImageData } from 'next/image';

// swiper
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// swiper css
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// images
import pro1 from '@/assets/pro1.webp';
import pro2 from '@/assets/pro2.webp';

const pics: StaticImageData[] = [pro1, pro2];

export default function ImagesSwiper() {
  return (
    <div className="w-full lg:w-[70%]">
        <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            pagination={{ clickable: true }}
            navigation
            autoplay={{ delay: 4000 }}
            loop
            className="rounded overflow-hidden h-full"
        >
            {pics.map((pic, index) => (
            <SwiperSlide key={index} >
                <div className="flex justify-center items-center w-full h-full bg-gray-100">
                    <Image
                        src={pic}
                        alt={`slide-${index}`}
                        width={250}
                        height={0}
                        className="rounded"
                    />
                </div>
            </SwiperSlide>
            ))}
        </Swiper>
    </div>
  )
}

