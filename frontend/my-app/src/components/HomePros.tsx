'use client';

import React, { useEffect, useState } from 'react';
//next link$image
import Link from 'next/link';
import Image from 'next/image';
//swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
//swiper css
import 'swiper/css';
import 'swiper/css/navigation';
// product type
import { Product } from '@/types';
// skeleton component
import ProductCardSkeleton from '@/components/skeletons/ProductCardSkeleton';

//handle cart
import {handleAddToCart} from "@/lib/cart"

export default function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // make an arr of 12 elements(val = 0)
  const skeletonArray = Array(12).fill(0);

  // get products
  useEffect(() => {
    fetch('http://localhost:8082/app-api/products/get.php')
      .then(res => res.json())
      .then((data: Product[]) => {
        setProducts(data);

       // we get all the categories by the map, and we used the set to get the uniqes, and then we converted the set to array by the spreed operator
       const categories = [...new Set(data.map(item => item.category))];

        setCategories(categories);
        setLoading(false);
      });
  }, []);



  return (
    <div className="container mx-auto my-12 px-4">
        {/* // show the skeleton if the products still didnt appear */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skeletonArray.map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
        // loop on the uniqe categories
        categories.map((category, index) => (
          <div key={index} className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-900">{category}</h3>
              <Link
                href={`/category/${category}`}
                className="bg-gray-900 text-white px-4 py-2 rounded hover:opacity-90 transition"
              > show all </Link>
            </div>

            {/* we made a swipper for every category then we will put just the products of this category on it*/}
            <Swiper
              modules={[Navigation]}
              navigation
              slidesPerView={3}
              spaceBetween={16}
              breakpoints={{
                1200: { slidesPerView: 4 },
                992: { slidesPerView: 3 },
                768: { slidesPerView: 2 },
                300: { slidesPerView: 1 },
              }}
            >
              {products.filter(p => p.category === category) // we just get the products that the cat === the cat of this sec
                .map(product => (
                  <SwiperSlide key={product.id}>
                    <div className="bg-white shadow rounded overflow-hidden flex flex-col items-center text-center p-4 h-[400px]">
                      <Link href={`/products/${product.id}`}>
                        <Image
                          src={product.image.trim()}
                          alt={product.title}
                          width={200}
                          height={200}
                          className="mx-auto h-[200px] object-contain"
                        />
                      </Link>
                      <div className="mt-4">
                        <p className="text-lg font-medium text-gray-800">
                          {/* cut the string if > 30*/}
                          {product.title.length > 30 ? `${product.title.substring(0, 30)}...` : product.title}
                        </p>
                        <h5 className="text-gray-900 text-xl my-2">{product.price} pound</h5>
                        <button
                          onClick={() => handleAddToCart(product.id)}
                          className="bg-gray-900 text-white px-4 py-2 rounded inline-block h-[38px] cursor-pointer mr-1"
                        >
                          Add to Cart
                        </button>
                        <Link
                          href={`/products/${product.id}`}
                          className="bg-gray-900 text-white px-4 py-2 rounded inline-block h-[38px]"
                        > See Details </Link>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
            </Swiper>
          </div>
        ))
      )}
    </div>
  );
}
