'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

// images
import img1 from '@/assets/1.jpg';
import img2 from '@/assets/2.jpg';

// components
import ProductsSection from '@/components/HomePros';
import Testimonials from '@/components/Testimonials';
import ImagesSwiper from '@/components/ImagesSwiper';


export default function Home() {

  const [userName, setUserName] = useState<string>('');

  useEffect(() => {
    const name = localStorage.getItem('userName');
    if (name) setUserName(name);
  }, []);


  return (
  <section className="py-12">
    <div className="container mx-auto px-4">
    <div className="text-center py-4 px-3 text-gray-50 bg-gray-950 w-full font-medium mb-10">
      welcome {userName ? `${userName}` : ''}
    </div>
      <div className="flex flex-wrap">
        <div className="hidden lg:flex flex-col gap-4 w-full lg:w-[30%] pr-4">
          <Image
            src={img1}
            alt="Side Image 1"
            width={0}
            height={0}
            className="w-full rounded-xl shadow h-[200px]"
          />
          <Image
            src={img2}
            alt="Side Image 2"
            width={0}
            height={0}
            className="w-full rounded-xl shadow h-[200px]"
          />
        </div>
        <ImagesSwiper />
      </div>
      <ProductsSection />
      <Testimonials />
    </div>
  </section>

  );
}
