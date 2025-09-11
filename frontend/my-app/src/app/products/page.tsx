'use client';

import { useEffect, useState } from 'react';
// next image&link
import Image from 'next/image';
import Link from 'next/link';
//types
import {Product} from "@/types"
//add to cart 
import AddToCartBTN from "@/components/AddToCartBTN"

export default function AllProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [current, setCurrent] = useState(1);

  const itemsPerPage = 9;

  useEffect(() => {
    fetch('http://localhost:8082/app-api/products/get.php')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => {
        console.error("fetching error: ", err);
      });
  }, []);

  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  /*
    for ex: if filtered lendth = 20, and itemsPerPage = 9,
    so 20/9 = 2.2 
    and we used ceil to make the 2.2 equall to 3 
    cuz 9 + 9 = 18, so we have another 2 products
    thats why we made three pages  
  */
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  /*
    the current equal = 1, and items per page = 9,
    so ( 1 - 1) * 9 = 0
    so we will start from index 0, not 1 (thats why we said 1 - 1)
  */
  const startIndex = (current - 1) * itemsPerPage;

  /* 
    end = start(0) + items per page(9) = 9
    but we dont include the end(index 9) .. we will use slice
    another ex: 
      in the second page: 
        start(9) + items per page (9) = 18
  */
  const endIndex = startIndex + itemsPerPage;

  // slice will includ the start but not the end (9, or 18, or 27 ...)
  const displayed = filtered.slice(startIndex, endIndex);

  return (
    <main className="min-h-screen p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-6">all products</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="search..."
          className="w-full md:w-1/2 p-2 border rounded"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrent(1);
          }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {displayed.length > 0 ? (
          displayed.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow rounded overflow-hidden flex flex-col items-center text-center p-4 h-[400px]"
            >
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
                  {product.title.length > 30 ? `${product.title.slice(0, 30)}...` : product.title}
                </p>
                <h5 className="text-gray-900 text-xl my-2">{product.price} $</h5>
                <AddToCartBTN productId={product.id} />
                <Link
                  href={`/products/${product.id}`}
                  className="bg-gray-900 text-white px-6 py-2 rounded inline-block ml-2"
                >
                  See details
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-3">no products </p>
        )}

      {/* pagination */}
      </div>
        {totalPages > 1 && (
          <div className="mt-6 flex justify-center items-center gap-2">
            <button
              // if current = 1, make the btn disabled, so the user cant click it
              disabled={current === 1}
              onClick={() => setCurrent(current - 1)}
              className="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer"
            >
              previous
            </button>

            <span className="px-3 py-1">
              {current} from {totalPages} pages
            </span>

            <button
              disabled={current === totalPages}
              onClick={() => setCurrent(current + 1)}
              className="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer"
            >
              next
            </button>
          </div>
        )}
    </main>
  );
}
